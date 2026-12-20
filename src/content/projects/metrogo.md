---
title: MetroGo
file: metrogo.exe
summary: A Delhi Metro route planner that shows the fastest, cheapest and fewest-changes routes side by side.
chips: ['C++17', 'SQLite', 'Bellman-Ford']
status: Deployed
meta: TEAM OF 3 · 2026
art: metro
order: 1
links:
  - { label: Live site, href: 'https://metro-planner-rosy.vercel.app/' }
  - { label: GitHub, href: 'https://github.com/Vanshi1107/Metro-Route-Planner' }
arch:
  - { label: 'Browser: HTML, CSS, JS', colour: cream }
  - { label: 'C++ server (cpp-httplib)', colour: blueL }
  - { label: 'Router · Planner · Fares', colour: lav }
  - { label: SQLite, colour: yellow }
archNote: >-
  Simplified from the project README. An offline importer turns the DMRC GTFS feed into the database:
  262 stations, 327 track segments and 174 transfers, in 14 SQLite tables.
sections:
  - title: Overview
    body: >-
      A Delhi Metro journey planner for people who are new to the metro. Pick a start, a destination
      and what matters most; get the route, where to change, the time and the fare. Built for a
      project-based learning course by a team of three: Vanshika Maheshwari, Harshita Agrawal and
      Priyanshi Tamta.
  - title: Problem
    body: >-
      Most metro apps assume you already know what "towards Rithala" or "change at Kashmere Gate"
      means. MetroGo is built for someone who has just arrived in Delhi, and spells out the direction
      and every change in plain steps.
  - title: Features
    body: >-
      Fastest, cheapest and fewest-changes routes shown side by side. Search that understands line
      names and misspellings. Each journey drawn as a bar of coloured line blocks. Fares that follow
      DMRC distance slabs and say "fare not computed" instead of guessing. Accounts with saved
      journeys. An admin page to pause stations or suspend lines, with an impact preview first and
      every change logged.
  - title: Tech stack
    body: >-
      C++17, SQLite, cpp-httplib, plain HTML, CSS and JavaScript, Leaflet with OpenStreetMap, CMake
      and Docker. Backend on Fly.io, site on Vercel.
  - title: Architecture
    kind: arch
    body: >-
      One C++ program keeps its logic in libraries and its data in one SQLite file. Every station has
      a platform node and one train node per direction, so a route can never turn round between
      stations.
  - title: Key decision
    body: >-
      The course recommended Bellman-Ford, so Dijkstra was removed. Measured over 524 searches on the
      real network, Bellman-Ford took 84 ms against Dijkstra 27 ms, with about 29 times as many edge
      checks. A single search still takes a fraction of a millisecond, so users never feel the
      difference.
  - title: My contribution
    body: >-
      I built the login pages, worked on the SQLite database, contributed to the route-planning logic
      and handled testing and verification.
  - title: Testing
    body: >-
      A separately written solver checks the router on every pair of stations, and fare distances are
      cross-checked with Floyd-Warshall. 12 C++ test programs run on Windows and inside every Docker
      build, 101 checks cover station search across all 262 names, and 29 API checks were run against
      the live deployment, both directly and through Vercel.
  - title: Results & limitations
    body: >-
      Working and deployed. Not yet compared with the official DMRC planner. The timetable data is
      from August 2023 and its calendar ended on 31 December 2025. Not yet tried by first-time riders.
      The time to change trains is a 240-second placeholder, and there are no fares for the Aqua Line
      or Rapid Metro.
  - title: Links
    kind: links
    body: The live site and the source code.
---
