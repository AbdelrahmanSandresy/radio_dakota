# App Planning Outline

## Fundamental Questions

### Identifying the App

1. What problem does the App solve? - Allows for listeners to request songs and add it to a queue of a playlist.

2. Why would someone use it? - Saves time on making requests through chat, saves effort retrieving the requested song. Empowers users to add to the playlist and boosts co-operation while building the playlist.

3. What pain points exists today? - Instructor has to manage the playlist and take personal requests. The alternative is playing music the listeners don't enjoy or didn't request. Wasting time and missing requests. Listeners using specific apps have to have an account with the app.

4. How are users solving this now? - Youtube music, apple music, spotify.

### Who is the user

1. Who will use the app? - Dakota cohort students and instructors

2. Are there multiple user types? - Yes the instructors should have a privilege to skip tracks or delete tracks queued to the playlist.

3. What information does each user need? - Sign in token or password for the playlist. The queued songs on the playlist as well as the now playing song.

### User Goals

1. What actions do people come here to accomplish? - Manage the playlist for Dakota chat. Add songs, create playlist and update playlist.
2. Top 3 reasons for visit?

   a. Add a song request - UPDATE | PUT
   b. create a playlist - CREATE | POST
   c. update the playlist - UPDATE | PUT

#### Information Needed

1. What do users view? - They are likely to view the following resources:

   a. Now playing song
   b. queued songs

2. What should they never see? - Other users profiles

3. What do they create/update/delete? - songs in the playlist

## User Journey

User should visit my application and be faced with a login page that asks for a password to access the app.

After login users should see the now playing song and the queued songs. They should be able to add songs to the playlist. Instructors should have the ability to delete songs from the playlist or skip them. 


I would like you to build a Front-End Single Page Application from the wire frames and user stories I have mapped out. 

The tech-stack for this application will be as follows:
- React.js + Vite
- React Router DOM with Browser Router

There will be no API interactions and all data should be retained only at the browser level, meaning if I refresh/rerender my site all of the data should reset.

