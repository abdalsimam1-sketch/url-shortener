# URL Shortener Requirements

## Overview

A URL shortening app where a visitor can submit a long link and get back a short link. The visitor can copy it with a Copy button, and opening the short link redirects to the original. A visitor can shorten up to 3 links per hour. All short links and their originals are saved in the database.

A visitor can create an account and log in. A logged-in user can shorten links in the same way, with no hourly limit. They see their 3 most recent links on the home page and have a links page where they can view all their links and delete any they no longer need. Users can only see their own links.

## Users

- **Logged-in users :** a visitor who created an account and logged in. Can shorten links with no limit, see thier recent links, view all thier links and delete them.
- **Visitor :** anyone using the app without an account. Can shorten links, limited to 3 links per hour

## Functional Requirements

- **FR1:** A visitor can submit a long link and receive a short link.
- **FR2:** The short link is shown with a Copy button.
- **FR3:** The system saves every short link and its original link in the database.
- **FR4:** Opening a short link redirects the person to the original link.
- **FR5:** The system rejects an empty or invalid link and shows an error message.
- **FR6:** The system shows a not-found message when a short link does not exist.
- **FR7:** The system rejects a visitor's link request once they pass the hourly limit and tells them why.
- **FR8:** A visitor can create an account.
- **FR9:** A visitor can log in to their account.
- **FR10:** A logged-in user can log out.
- **FR11:** A link shortened by a logged-in user is saved under their account.
- **FR12:** A logged-in user can see their 3 most recent links.
- **FR13:** A logged-in user can see all their links.
- **FR14:** A logged-in user can delete any of their links.
- **FR15:** A user can login or signup with thier google account

## Non-functional Requirements

- **NFR1:** A visitor can shorten at most 3 links per hour, tracked by IP address.
- **NFR2:** A logged-in user can only access their own links.
- **NFR3:** A redirect completes in under 200 ms.
- **NFR4:** Only http and https links are accepted, up to 2,048 characters.
- **NFR5:** Passwords are stored hashed, never in plain text.
- **NFR6:** A logged-in user stays logged in for 7 days without logging in again.
- **NFR7:** The app works on phone, tablet and desktop, matching the design.

## Out of scope

- Analytics
- Link expiry
