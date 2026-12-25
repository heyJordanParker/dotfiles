---
name: watch-video
description: See a video as its frames in order, from a link or a file, and say what each moment shows. Use when a post, a person, or a task hands you a video, such as a design to copy or a bug someone recorded.
---

# Watch video

- Claude reads pictures and PDFs, and a video reaches it as nothing it can look at. This Skill turns the video into pictures, as Gemini's video understanding gives its model one frame a second in order.
- Each picture holds four frames in their order, left to right, then top to bottom, so a 40-second video is about ten pictures.

## 1. Get the video into the thread's folder

### Download a link with yt-dlp, and copy a file as it is
Template:
  mkdir -p /tmp/<thread id>/video && cd /tmp/<thread id>/video
  yt-dlp -q -o 'v.%(ext)s' '<link>'
  ffprobe -v error -show_entries format=duration:stream=codec_type -of csv=p=0 v.*
yt-dlp reads x.com, YouTube, Loom, and most other sites. The last line prints the length in seconds and whether the video has sound.

## 2. Turn it into pictures

### Take one frame a second, four to a picture
Template:
  ffmpeg -v error -i v.* -vf "fps=1,scale=960:-1,tile=2x2" second%02d.jpg
Picture `secondNN.jpg` holds seconds 4×(NN−1) to 4×NN−1.

IF you need how a motion moves, such as a transition's timing or easing:
### Take every frame of that one second, four to a picture
Template:
  ffmpeg -v error -ss <second> -t 1 -i v.* -vf "fps=30,scale=960:-1,tile=2x2" motion%02d.jpg
`fps=30` gives 8 pictures for that second, also from a screen recording that stores 120 frames a second.

## 3. Read every picture in its order

### Read each picture with the Read tool, and name the second of each moment you describe
Example: "At 12 s the submenu opens beside the list, and at 13 s its path shows as a breadcrumb."
Never: a description of a moment from one frame alone when the frames around it show what changes.

IF the video has sound:
### Say so in your answer, and that you did not hear it
This Skill has no transcript yet.
