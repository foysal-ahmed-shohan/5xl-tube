/* 5xL Tube — demo data.
   Videos use real YouTube IDs so thumbnails (i.ytimg.com) and the embedded player work.
   Some uploaders disable embedding — those will show YouTube's "watch on YouTube" notice;
   the rest play inline. Channels/avatars are generated locally (no external dependency). */

window.CATEGORIES = ["All", "Music", "Pop", "Dance", "Rock", "Hip hop", "Live", "Recently uploaded", "Mixes"];

// channelId -> channel
window.CHANNELS = {
  rickastley:  { name: "Rick Astley",     subs: "4.1M", grad: ["#ef4444", "#7c2d12"], banner: ["#ef4444", "#111827"] },
  officialpsy: { name: "officialpsy",     subs: "18.7M", grad: ["#3b82f6", "#1e3a8a"], banner: ["#2563eb", "#0b1020"] },
  luisfonsi:   { name: "Luis Fonsi",      subs: "32.6M", grad: ["#f59e0b", "#b45309"], banner: ["#f59e0b", "#111827"] },
  edsheeran:   { name: "Ed Sheeran",      subs: "54.2M", grad: ["#22c55e", "#14532d"], banner: ["#16a34a", "#0b1020"] },
  markronson:  { name: "Mark Ronson",     subs: "6.8M", grad: ["#a855f7", "#581c87"], banner: ["#a855f7", "#111827"] },
  queen:       { name: "Queen Official",  subs: "16.4M", grad: ["#eab308", "#713f12"], banner: ["#eab308", "#111827"] },
  alanwalker:  { name: "Alan Walker",     subs: "45.9M", grad: ["#06b6d4", "#0e7490"], banner: ["#06b6d4", "#0b1020"] },
  katyperry:   { name: "Katy Perry",      subs: "43.1M", grad: ["#ec4899", "#831843"], banner: ["#ec4899", "#111827"] },
  onerepublic: { name: "OneRepublic",     subs: "9.2M", grad: ["#14b8a6", "#134e4a"], banner: ["#14b8a6", "#0b1020"] },
  jawed:       { name: "jawed",           subs: "4.9M", grad: ["#64748b", "#1e293b"], banner: ["#64748b", "#0b1020"] },
};

const V = (id, title, channelId, views, age, dur, cats, likes, desc) =>
  ({ id, title, channelId, views, age, dur, cats, likes, desc });

window.VIDEOS = [
  V("dQw4w9WgXcQ", "Rick Astley - Never Gonna Give You Up (Official Music Video)", "rickastley", "1.5B", "14 years ago", "3:33", ["Music","Pop","Recently uploaded"], "17M", "The official video for “Never Gonna Give You Up” by Rick Astley. A timeless classic and the internet's favourite surprise."),
  V("9bZkp7q19f0", "PSY - GANGNAM STYLE (강남스타일) M/V", "officialpsy", "5.1B", "13 years ago", "4:13", ["Music","Pop","Dance"], "27M", "PSY's GANGNAM STYLE — the song that broke YouTube's view counter."),
  V("kJQP7kiw5Fk", "Luis Fonsi - Despacito ft. Daddy Yankee", "luisfonsi", "8.6B", "8 years ago", "4:42", ["Music","Pop"], "52M", "“Despacito” official music video featuring Daddy Yankee."),
  V("JGwWNGJdvx8", "Ed Sheeran - Shape of You (Official Music Video)", "edsheeran", "6.4B", "8 years ago", "4:24", ["Music","Pop"], "33M", "The official music video for Ed Sheeran's “Shape of You”."),
  V("OPf0YbXqDm0", "Mark Ronson - Uptown Funk (Official Video) ft. Bruno Mars", "markronson", "5.3B", "10 years ago", "4:31", ["Music","Pop","Dance"], "20M", "Uptown Funk by Mark Ronson ft. Bruno Mars — pure groove."),
  V("fJ9rUzIMcZQ", "Queen – Bohemian Rhapsody (Official Video Remastered)", "queen", "1.8B", "16 years ago", "5:59", ["Music","Rock"], "14M", "The iconic “Bohemian Rhapsody” by Queen, remastered in HD."),
  V("60ItHLz5WEA", "Alan Walker - Faded", "alanwalker", "3.7B", "9 years ago", "3:32", ["Music","Dance"], "26M", "“Faded” by Alan Walker — the anthem of a generation."),
  V("CevxZvSJLk8", "Katy Perry - Roar (Official)", "katyperry", "4.1B", "12 years ago", "3:43", ["Music","Pop"], "16M", "Katy Perry's “Roar” official music video."),
  V("hT_nvWreIhg", "OneRepublic - Counting Stars", "onerepublic", "4.3B", "11 years ago", "4:44", ["Music","Pop","Rock"], "18M", "“Counting Stars” by OneRepublic — official music video."),
  V("jNQXAC9IVRw", "Me at the zoo", "jawed", "350M", "20 years ago", "0:19", ["Recently uploaded","Live"], "12M", "The very first video uploaded to YouTube. The one that started it all."),
];

// Demo comments reused on watch pages
window.COMMENTS = [
  { user: "Tahmid R.", age: "2 days ago", text: "This never gets old. A true classic 🔥", likes: "1.2K", grad: ["#f59e0b","#b45309"] },
  { user: "Nadia K.", age: "1 week ago", text: "Who's still watching this in 2026? 🙌", likes: "843", grad: ["#3b82f6","#1e3a8a"] },
  { user: "Sahil A.", age: "3 weeks ago", text: "The quality and vibe are unmatched. 5xL Tube recommendations on point!", likes: "402", grad: ["#22c55e","#14532d"] },
  { user: "Maya P.", age: "1 month ago", text: "Came here from a meme, stayed for the song 😂", likes: "2.5K", grad: ["#ec4899","#831843"] },
];
