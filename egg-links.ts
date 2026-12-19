// Special days: "MM-DD" -> URL (checked first)
export const specialDays: Record<string, string> = {
  "02-01": "https://www.youtube.com/watch?v=SCItkITK3MU",
  "04-14": "/Hidden/Avril-14th",
  "09-17": "https://georgewbush-whitehouse.archives.gov/news/releases/2002/09/20020917-7.html",
  "10-03": "https://www.youtube.com/watch?v=ILpCKQlDmhc",
  "10-09": "https://www.youtube.com/live/py2SYno3iCQ",
  "11-10": "/Hidden/Circulatory-System-Day",
  "12-01": "/Hidden/Playing-chicken",
  "12-14": "https://www.youtube.com/watch?v=6pHJUUtjuCM",
}

// Every other day, one of these is picked at random, formal of "link",
export const randomLinks: string[] = []

export const arenaEndpoint = "https://api.are.na/v3/channels/eggs-xo6kglwnkzq/contents?per=100"