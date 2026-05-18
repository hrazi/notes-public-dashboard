<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

// Google Calendar ICS feed URL
$icsUrl = 'https://calendar.google.com/calendar/ical/haider.razi%40gmail.com/public/basic.ics';

// Cache file to avoid hitting Google too often
$cacheFile = __DIR__ . '/../data/google-calendar-cache.json';
$cacheDir = dirname($cacheFile);
$cacheMaxAge = 300; // 5 minutes

// Ensure data directory exists
if (!is_dir($cacheDir)) {
    mkdir($cacheDir, 0755, true);
}

// Check cache
if (file_exists($cacheFile) && (time() - filemtime($cacheFile)) < $cacheMaxAge) {
    echo file_get_contents($cacheFile);
    exit;
}

// Fetch ICS feed
$icsContent = @file_get_contents($icsUrl);
if ($icsContent === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch calendar']);
    exit;
}

// Parse ICS content
$events = parseICS($icsContent);

// Cache the result
$result = json_encode($events, JSON_PRETTY_PRINT);
file_put_contents($cacheFile, $result);

echo $result;

function parseICS($icsContent) {
    $events = [];
    $lines = explode("\n", str_replace("\r\n", "\n", $icsContent));

    $inEvent = false;
    $event = [];
    $currentKey = '';

    foreach ($lines as $line) {
        $line = trim($line);

        // Handle line continuations (lines starting with space or tab)
        if (preg_match('/^[ \t]/', $line) && $currentKey) {
            $event[$currentKey] .= substr($line, 1);
            continue;
        }

        if ($line === 'BEGIN:VEVENT') {
            $inEvent = true;
            $event = [];
            continue;
        }

        if ($line === 'END:VEVENT') {
            $inEvent = false;
            if (!empty($event['SUMMARY']) && !empty($event['DTSTART'])) {
                $parsedEvent = parseEvent($event);
                if ($parsedEvent) {
                    $events[] = $parsedEvent;
                }
            }
            continue;
        }

        if ($inEvent && strpos($line, ':') !== false) {
            // Handle properties with parameters (e.g., DTSTART;TZID=America/Los_Angeles:20210720T180000)
            $colonPos = strpos($line, ':');
            $keyPart = substr($line, 0, $colonPos);
            $value = substr($line, $colonPos + 1);

            // Extract just the property name (before any semicolon)
            $semicolonPos = strpos($keyPart, ';');
            $key = $semicolonPos !== false ? substr($keyPart, 0, $semicolonPos) : $keyPart;

            $event[$key] = $value;
            $currentKey = $key;
        }
    }

    return $events;
}

function parseEvent($event) {
    $summary = isset($event['SUMMARY']) ? decodeICSString($event['SUMMARY']) : '';
    $description = isset($event['DESCRIPTION']) ? decodeICSString($event['DESCRIPTION']) : '';
    $location = isset($event['LOCATION']) ? decodeICSString($event['LOCATION']) : '';

    // Parse start date/time
    $dtStart = $event['DTSTART'];

    // Determine if it's an all-day event (YYYYMMDD format without time)
    $isAllDay = strlen(preg_replace('/[^0-9]/', '', $dtStart)) === 8;

    $startDate = null;
    $time = '';
    $endDate = null;
    $endTime = '';

    if ($isAllDay) {
        // All-day event
        if (preg_match('/^(\d{4})(\d{2})(\d{2})$/', $dtStart, $m)) {
            $startDate = $m[1] . '-' . $m[2] . '-' . $m[3];
        }
        if (isset($event['DTEND']) && preg_match('/^(\d{4})(\d{2})(\d{2})$/', $event['DTEND'], $m)) {
            $endDate = $m[1] . '-' . $m[2] . '-' . $m[3];
        }
    } else {
        // Timed event - convert from UTC to Eastern
        if (preg_match('/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/', $dtStart, $m)) {
            $dt = new DateTime("{$m[1]}-{$m[2]}-{$m[3]} {$m[4]}:{$m[5]}:{$m[6]}", new DateTimeZone('UTC'));
            $dt->setTimezone(new DateTimeZone('America/Los_Angeles'));
            $startDate = $dt->format('Y-m-d');
            $time = $dt->format('H:i');
        }
        if (isset($event['DTEND']) && preg_match('/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/', $event['DTEND'], $m)) {
            $dt = new DateTime("{$m[1]}-{$m[2]}-{$m[3]} {$m[4]}:{$m[5]}:{$m[6]}", new DateTimeZone('UTC'));
            $dt->setTimezone(new DateTimeZone('America/Los_Angeles'));
            $endDate = $dt->format('Y-m-d');
            $endTime = $dt->format('H:i');
        }
    }

    if (!$startDate) return null;

    // Parse recurrence rule if present
    $rrule = isset($event['RRULE']) ? parseRRule($event['RRULE']) : null;

    return [
        'title' => $summary,
        'date' => $startDate,
        'endDate' => $endDate,
        'time' => $time,
        'endTime' => $endTime,
        'isAllDay' => $isAllDay,
        'description' => $description,
        'location' => $location,
        'rrule' => $rrule,
        'source' => 'google',
        'uid' => isset($event['UID']) ? $event['UID'] : null
    ];
}

function parseICSDate($dateStr) {
    // Remove any timezone suffix or Z
    $isUTC = substr($dateStr, -1) === 'Z';
    $dateStr = preg_replace('/Z$/', '', $dateStr);

    // Handle YYYYMMDD format (all-day events)
    if (preg_match('/^(\d{4})(\d{2})(\d{2})$/', $dateStr, $m)) {
        return $m[1] . '-' . $m[2] . '-' . $m[3];
    }

    // Handle YYYYMMDDTHHMMSS format
    if (preg_match('/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/', $dateStr, $m)) {
        // Create DateTime in UTC
        $dt = new DateTime("{$m[1]}-{$m[2]}-{$m[3]} {$m[4]}:{$m[5]}:{$m[6]}", new DateTimeZone('UTC'));
        // Convert to US Eastern time (EST/EDT)
        $dt->setTimezone(new DateTimeZone('America/Los_Angeles'));
        return $dt->format('Y-m-d');
    }

    return null;
}

function parseRRule($rrule) {
    $parts = explode(';', $rrule);
    $rule = [];
    foreach ($parts as $part) {
        list($key, $value) = explode('=', $part);
        $rule[$key] = $value;
    }
    return $rule;
}

function decodeICSString($str) {
    // Decode escaped characters
    $str = str_replace('\\n', "\n", $str);
    $str = str_replace('\\,', ',', $str);
    $str = str_replace('\\;', ';', $str);
    $str = str_replace('\\\\', '\\', $str);
    return $str;
}
