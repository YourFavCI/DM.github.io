// config.js
// Live Production Configuration for D426 Joins Walkthrough

const APP_CONFIG = {
  courseCode: "D426",
  cohortTitle: "Understanding & Answering Joins Questions",

  // Prerequisite Panopto Mini-Cohort
  panoptoUrl: "https://wgu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=2462ca23-7d1a-40e5-818a-b386014ea956",
  videoCode: "ALIASES",

  // 10 Rotating Course Instructor Access Codes (Case-insensitive)
  instructorCodes: [
    "JOINPRO1",
    "JOINCLUE2",
    "SQLPATH3",
    "TABLEKEY4",
    "SYNTAX5",
    "LOGIC6",
    "D426JOIN7",
    "MASTER8",
    "QUERY9",
    "VENN10"
  ],

  // Gate and Mastery Rules
  definitionPassTarget: 8,   // Must answer 8 definition questions correctly
  definitionMaxStrikes: 4,   // Resets on 4th miss
  capstonePenaltyCount: 2,   // Extra definition questions served if Visual Capstone is missed
  masteryMaxStrikes: 3       // Stops Mastery check on 3rd miss and prompts restart
};