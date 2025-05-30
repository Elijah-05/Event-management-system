// server.js
import express from "express";
import cors from "cors";

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Example event data
const events = [
  {
    id: "1",
    title: "Tech Conference 2025",
    description:
      "Annual technology conference featuring AI, blockchain, and cloud computing innovations. Network with industry leaders and attend hands-on workshops.",
    date: "2025-09-15T09:00:00Z",
    status: "upcoming",
    registrationCount: 42,
  },
  {
    id: "2",
    title: "Summer Art Festival",
    description:
      "Outdoor festival showcasing local artists, live music, and interactive installations. Food trucks and family-friendly activities available.",
    date: "2025-07-22T10:00:00Z",
    status: "ongoing",
    registrationCount: 128,
  },
  {
    id: "3",
    title: "Marathon for Charity",
    description:
      "5K/10K races through downtown to support children's education. Includes post-race celebration with awards and refreshments.",
    date: "2025-05-10T07:30:00Z",
    status: "past",
    registrationCount: 356,
  },
  {
    id: "4",
    title: "Startup Pitch Competition",
    description:
      "Early-stage startups present to investors for funding opportunities. Includes mentoring sessions and networking reception.",
    date: "2025-11-05T13:00:00Z",
    status: "upcoming",
    registrationCount: 23,
  },
  {
    id: "5",
    title: "Food & Wine Tasting",
    description:
      "Exclusive evening featuring gourmet dishes paired with premium wines from local vineyards.",
    date: "2025-08-14T18:00:00Z",
    status: "upcoming",
    registrationCount: 87,
  },
  {
    id: "6",
    title: "Science Fair Exhibition",
    description:
      "Student projects showcasing innovations in robotics, environmental science, and biochemistry.",
    date: "2025-04-20T10:00:00Z",
    status: "past",
    registrationCount: 64,
  },
  {
    id: "7",
    title: "Yoga Retreat Weekend",
    description:
      "Relaxing getaway with daily yoga sessions, meditation workshops, and healthy meals in a mountain resort.",
    date: "2025-06-30T08:00:00Z",
    status: "ongoing",
    registrationCount: 32,
  },
  {
    id: "8",
    title: "Film Festival Premiere",
    description:
      "Opening night of the international film festival featuring indie filmmakers and Q&A sessions.",
    date: "2025-10-01T19:00:00Z",
    status: "upcoming",
    registrationCount: 210,
  },
  {
    id: "9",
    title: "Winter Coding Bootcamp",
    description:
      "Intensive 2-week programming course covering JavaScript, React, and Node.js fundamentals.",
    date: "2025-01-15T09:00:00Z",
    status: "past",
    registrationCount: 48,
  },
  {
    id: "10",
    title: "Business Leadership Summit",
    description:
      "Keynote speeches and panel discussions on modern leadership strategies and organizational growth.",
    date: "2025-03-08T08:30:00Z",
    status: "past",
    registrationCount: 176,
  },
];

// Get all events list
app.get("/api/events", (req, res) => {
  setTimeout(() => {
    res.json(events);
  }, 2000); // artificial delay (just to show you the loading shimer)
});

// Get a single event by its ID
app.get("/api/events/:id", (req, res) => {
  const event = events.find((e) => e.id === req.params.id);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  setTimeout(() => {
    res.json(event);
  }, 2000); // artificial delay (just to show you the loading shimer)
});

// Creating a new event 
app.post("/api/events", (req, res) => {
  const newEvent = { id: Date.now().toString(), ...req.body };
  events.push(newEvent);
  res.status(201).json(newEvent);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
