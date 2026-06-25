import { CollegeCutoff } from "../types/index";

// Realistic baseline cutoffs for various engineering branches in India
// Covers IITs, NITs, IIITs, GFTIs, Central Universities, State Government Colleges, and Private Institutions
export const SAMPLE_COLLEGES: CollegeCutoff[] = [
  {
    id: "iit-b-cse",
    collegeName: "Indian Institute of Technology, Bombay (IITB)",
    branch: "Computer Science Engineering",
    state: "Maharashtra",
    location: "Mumbai, Maharashtra",
    tier: 1,
    placements: "24.5 LPA Avg (Highest 1.5 CR+)",
    fees: "₹2.2 Lakhs/year",
    institutionType: "IIT",
    categoryCutoffs: {
      General: { aiMin: 1, aiMax: 350, hsMin: 1, hsMax: 350 },
      OBC: { aiMin: 400, aiMax: 950, hsMin: 400, hsMax: 950 },
      SC: { aiMin: 1000, aiMax: 2000, hsMin: 1000, hsMax: 2000 },
      ST: { aiMin: 1500, aiMax: 3000, hsMin: 1500, hsMax: 3000 },
      EWS: { aiMin: 350, aiMax: 600, hsMin: 350, hsMax: 600 }
    }
  },
  {
    id: "iit-b-ee",
    collegeName: "Indian Institute of Technology, Bombay (IITB)",
    branch: "Electrical Engineering",
    state: "Maharashtra",
    location: "Mumbai, Maharashtra",
    tier: 1,
    placements: "20.1 LPA Avg",
    fees: "₹2.2 Lakhs/year",
    institutionType: "IIT",
    categoryCutoffs: {
      General: { aiMin: 351, aiMax: 1500, hsMin: 351, hsMax: 1500 },
      OBC: { aiMin: 1000, aiMax: 2800, hsMin: 1000, hsMax: 2800 },
      SC: { aiMin: 2200, aiMax: 4500, hsMin: 2200, hsMax: 4500 },
      ST: { aiMin: 3100, aiMax: 6000, hsMin: 3100, hsMax: 6000 },
      EWS: { aiMin: 700, aiMax: 1700, hsMin: 700, hsMax: 1700 }
    }
  },
  {
    id: "iit-d-cse",
    collegeName: "Indian Institute of Technology, Delhi (IITD)",
    branch: "Computer Science Engineering",
    state: "Delhi",
    location: "New Delhi",
    tier: 1,
    placements: "23.8 LPA Avg",
    fees: "₹2.25 Lakhs/year",
    institutionType: "IIT",
    categoryCutoffs: {
      General: { aiMin: 10, aiMax: 400, hsMin: 10, hsMax: 400 },
      OBC: { aiMin: 450, aiMax: 1100, hsMin: 450, hsMax: 1100 },
      SC: { aiMin: 1200, aiMax: 2300, hsMin: 1200, hsMax: 2300 },
      ST: { aiMin: 1800, aiMax: 3200, hsMin: 1800, hsMax: 3200 },
      EWS: { aiMin: 400, aiMax: 700, hsMin: 400, hsMax: 700 }
    }
  },
  {
    id: "iit-d-ai",
    collegeName: "Indian Institute of Technology, Delhi (IITD)",
    branch: "Artificial Intelligence",
    state: "Delhi",
    location: "New Delhi",
    tier: 1,
    placements: "24.1 LPA Avg",
    fees: "₹2.25 Lakhs/year",
    institutionType: "IIT",
    categoryCutoffs: {
      General: { aiMin: 15, aiMax: 500, hsMin: 15, hsMax: 500 },
      OBC: { aiMin: 500, aiMax: 1300, hsMin: 500, hsMax: 1300 },
      SC: { aiMin: 1300, aiMax: 2500, hsMin: 1300, hsMax: 2500 },
      ST: { aiMin: 1900, aiMax: 3500, hsMin: 1900, hsMax: 3500 },
      EWS: { aiMin: 500, aiMax: 850, hsMin: 500, hsMax: 850 }
    }
  },
  {
    id: "iit-m-cse",
    collegeName: "Indian Institute of Technology, Madras (IITM)",
    branch: "Computer Science Engineering",
    state: "Tamil Nadu",
    location: "Chennai, Tamil Nadu",
    tier: 1,
    placements: "22.5 LPA Avg",
    fees: "₹2.1 Lakhs/year",
    institutionType: "IIT",
    categoryCutoffs: {
      General: { aiMin: 20, aiMax: 600, hsMin: 20, hsMax: 600 },
      OBC: { aiMin: 650, aiMax: 1500, hsMin: 650, hsMax: 1500 },
      SC: { aiMin: 1400, aiMax: 2800, hsMin: 1400, hsMax: 2800 },
      ST: { aiMin: 2000, aiMax: 3800, hsMin: 2000, hsMax: 3800 },
      EWS: { aiMin: 600, aiMax: 950, hsMin: 600, hsMax: 950 }
    }
  },
  {
    id: "iiit-h-cse",
    collegeName: "International Institute of Information Technology, Hyderabad (IIITH)",
    branch: "Computer Science Engineering",
    state: "Telangana",
    location: "Gachibowli, Hyderabad",
    tier: 1,
    placements: "32.0 LPA Avg",
    fees: "₹3.6 Lakhs/year",
    institutionType: "IIIT",
    categoryCutoffs: {
      General: { aiMin: 100, aiMax: 1200, hsMin: 100, hsMax: 1200 },
      OBC: { aiMin: 1100, aiMax: 2600, hsMin: 1100, hsMax: 2600 },
      SC: { aiMin: 3000, aiMax: 6000, hsMin: 3000, hsMax: 6000 },
      ST: { aiMin: 4000, aiMax: 8000, hsMin: 4000, hsMax: 8000 },
      EWS: { aiMin: 1000, aiMax: 2000, hsMin: 1000, hsMax: 2000 }
    }
  },
  {
    id: "iiit-h-ece",
    collegeName: "International Institute of Information Technology, Hyderabad (IIITH)",
    branch: "Electronics",
    state: "Telangana",
    location: "Gachibowli, Hyderabad",
    tier: 1,
    placements: "25.2 LPA Avg",
    fees: "₹3.6 Lakhs/year",
    institutionType: "IIIT",
    categoryCutoffs: {
      General: { aiMin: 1000, aiMax: 4500, hsMin: 1000, hsMax: 4500 },
      OBC: { aiMin: 3500, aiMax: 8000, hsMin: 3500, hsMax: 8000 },
      SC: { aiMin: 8000, aiMax: 15000, hsMin: 8000, hsMax: 15000 },
      ST: { aiMin: 10000, aiMax: 20000, hsMin: 10000, hsMax: 20000 },
      EWS: { aiMin: 4000, aiMax: 7000, hsMin: 4000, hsMax: 7000 }
    }
  },
  {
    id: "nit-t-cse",
    collegeName: "National Institute of Technology, Trichy (NITT)",
    branch: "Computer Science Engineering",
    state: "Tamil Nadu",
    location: "Tiruchirappalli, Tamil Nadu",
    tier: 1,
    placements: "21.6 LPA Avg",
    fees: "₹1.5 Lakhs/year",
    institutionType: "NIT",
    categoryCutoffs: {
      General: { aiMin: 500, aiMax: 1800, hsMin: 1000, hsMax: 4500 },
      OBC: { aiMin: 1500, aiMax: 3300, hsMin: 3000, hsMax: 8505 },
      SC: { aiMin: 3500, aiMax: 7000, hsMin: 6000, hsMax: 15000 },
      ST: { aiMin: 5000, aiMax: 9500, hsMin: 10000, hsMax: 22000 },
      EWS: { aiMin: 1500, aiMax: 2800, hsMin: 2200, hsMax: 6500 }
    }
  },
  {
    id: "nit-t-ece",
    collegeName: "National Institute of Technology, Trichy (NITT)",
    branch: "Electronics",
    state: "Tamil Nadu",
    location: "Tiruchirappalli, Tamil Nadu",
    tier: 1,
    placements: "17.4 LPA Avg",
    fees: "₹1.5 Lakhs/year",
    institutionType: "NIT",
    categoryCutoffs: {
      General: { aiMin: 1801, aiMax: 4200, hsMin: 4000, hsMax: 9500 },
      OBC: { aiMin: 3200, aiMax: 7000, hsMin: 7000, hsMax: 15000 },
      SC: { aiMin: 6500, aiMax: 12000, hsMin: 12000, hsMax: 25000 },
      ST: { aiMin: 9000, aiMax: 18000, hsMin: 15000, hsMax: 35000 },
      EWS: { aiMin: 3000, aiMax: 6000, hsMin: 5000, hsMax: 12000 }
    }
  },
  {
    id: "nit-k-cse",
    collegeName: "National Institute of Technology, Surathkal (NITK)",
    branch: "Computer Science Engineering",
    state: "Karnataka",
    location: "Surathkal, Karnataka",
    tier: 1,
    placements: "20.8 LPA Avg",
    fees: "₹1.5 Lakhs/year",
    institutionType: "NIT",
    categoryCutoffs: {
      General: { aiMin: 600, aiMax: 2200, hsMin: 1200, hsMax: 5000 },
      OBC: { aiMin: 1800, aiMax: 3800, hsMin: 3500, hsMax: 9500 },
      SC: { aiMin: 4000, aiMax: 8000, hsMin: 7000, hsMax: 17000 },
      ST: { aiMin: 5500, aiMax: 11000, hsMin: 11000, hsMax: 25000 },
      EWS: { aiMin: 1800, aiMax: 3200, hsMin: 2500, hsMax: 7200 }
    }
  },
  {
    id: "nit-w-cse",
    collegeName: "National Institute of Technology, Warangal (NITW)",
    branch: "Computer Science Engineering",
    state: "Telangana",
    location: "Warangal, Telangana",
    tier: 1,
    placements: "20.5 LPA Avg",
    fees: "₹1.55 Lakhs/year",
    institutionType: "NIT",
    categoryCutoffs: {
      General: { aiMin: 700, aiMax: 2500, hsMin: 1500, hsMax: 5500 },
      OBC: { aiMin: 2000, aiMax: 4200, hsMin: 4000, hsMax: 11000 },
      SC: { aiMin: 4500, aiMax: 8500, hsMin: 8000, hsMax: 19000 },
      ST: { aiMin: 6000, aiMax: 12000, hsMin: 12000, hsMax: 27000 },
      EWS: { aiMin: 2000, aiMax: 3500, hsMin: 2800, hsMax: 8000 }
    }
  },
  {
    id: "iiit-d-cse",
    collegeName: "Indraprastha Institute of Information Technology, Delhi (IIITD)",
    branch: "Computer Science Engineering",
    state: "Delhi",
    location: "Okhla, New Delhi",
    tier: 1,
    placements: "21.0 LPA Avg",
    fees: "₹3.8 Lakhs/year",
    institutionType: "IIIT",
    categoryCutoffs: {
      General: { aiMin: 1200, aiMax: 4000, hsMin: 5000, hsMax: 12000 },
      OBC: { aiMin: 4000, aiMax: 8500, hsMin: 12000, hsMax: 28000 },
      SC: { aiMin: 9000, aiMax: 18000, hsMin: 25000, hsMax: 55000 },
      ST: { aiMin: 12000, aiMax: 24000, hsMin: 35000, hsMax: 75000 },
      EWS: { aiMin: 3500, aiMax: 6500, hsMin: 8000, hsMax: 18000 }
    }
  },
  {
    id: "dtu-cse",
    collegeName: "Delhi Technological University (DTU)",
    branch: "Computer Science Engineering",
    state: "Delhi",
    location: "Rohini, Delhi",
    tier: 1,
    placements: "16.8 LPA Avg",
    fees: "₹2.2 Lakhs/year",
    institutionType: "State Government College",
    categoryCutoffs: {
      General: { aiMin: 1500, aiMax: 6000, hsMin: 8000, hsMax: 25000 },
      OBC: { aiMin: 5000, aiMax: 14000, hsMin: 15000, hsMax: 45000 },
      SC: { aiMin: 1201, aiMax: 25000, hsMin: 30000, hsMax: 85000 },
      ST: { aiMin: 18000, aiMax: 35000, hsMin: 45000, hsMax: 120000 },
      EWS: { aiMin: 4500, aiMax: 10000, hsMin: 12000, hsMax: 35000 }
    }
  },
  {
    id: "dtu-ai",
    collegeName: "Delhi Technological University (DTU)",
    branch: "Artificial Intelligence",
    state: "Delhi",
    location: "Rohini, Delhi",
    tier: 1,
    placements: "17.2 LPA Avg",
    fees: "₹2.2 Lakhs/year",
    institutionType: "State Government College",
    categoryCutoffs: {
      General: { aiMin: 1800, aiMax: 6500, hsMin: 9000, hsMax: 27000 },
      OBC: { aiMin: 6000, aiMax: 15000, hsMin: 17000, hsMax: 48000 },
      SC: { aiMin: 14000, aiMax: 27000, hsMin: 32000, hsMax: 90000 },
      ST: { aiMin: 20000, aiMax: 38000, hsMin: 48000, hsMax: 130000 },
      EWS: { aiMin: 5000, aiMax: 11000, hsMin: 13000, hsMax: 38000 }
    }
  },
  {
    id: "dtu-ee",
    collegeName: "Delhi Technological University (DTU)",
    branch: "Electrical Engineering",
    state: "Delhi",
    location: "Rohini, Delhi",
    tier: 1,
    placements: "12.8 LPA Avg",
    fees: "₹2.2 Lakhs/year",
    institutionType: "State Government College",
    categoryCutoffs: {
      General: { aiMin: 8000, aiMax: 20000, hsMin: 25000, hsMax: 65000 },
      OBC: { aiMin: 18000, aiMax: 35000, hsMin: 45000, hsMax: 110000 },
      SC: { aiMin: 30000, aiMax: 60000, hsMin: 70000, hsMax: 180000 },
      ST: { aiMin: 40000, aiMax: 80000, hsMin: 90000, hsMax: 220000 },
      EWS: { aiMin: 12000, aiMax: 24000, hsMin: 30000, hsMax: 85000 }
    }
  },
  {
    id: "dtu-me",
    collegeName: "Delhi Technological University (DTU)",
    branch: "Mechanical Engineering",
    state: "Delhi",
    location: "Rohini, Delhi",
    tier: 1,
    placements: "11.2 LPA Avg",
    fees: "₹2.2 Lakhs/year",
    institutionType: "State Government College",
    categoryCutoffs: {
      General: { aiMin: 10000, aiMax: 24000, hsMin: 30000, hsMax: 78000 },
      OBC: { aiMin: 22000, aiMax: 42000, hsMin: 55000, hsMax: 130000 },
      SC: { aiMin: 35000, aiMax: 70000, hsMin: 80000, hsMax: 200000 },
      ST: { aiMin: 45000, aiMax: 90000, hsMin: 110000, hsMax: 260000 },
      EWS: { aiMin: 15000, aiMax: 28000, hsMin: 35000, hsMax: 95000 }
    }
  },
  {
    id: "coep-cse",
    collegeName: "College of Engineering, Pune (COEP)",
    branch: "Computer Science Engineering",
    state: "Maharashtra",
    location: "Shivajinagar, Pune",
    tier: 2,
    placements: "14.2 LPA Avg",
    fees: "₹1.15 Lakhs/year",
    institutionType: "State Government College",
    categoryCutoffs: {
      General: { aiMin: 2000, aiMax: 6500, hsMin: 3500, hsMax: 10000 },
      OBC: { aiMin: 6000, aiMax: 12000, hsMin: 9000, hsMax: 18000 },
      SC: { aiMin: 12000, aiMax: 22000, hsMin: 18000, hsMax: 32000 },
      ST: { aiMin: 18000, aiMax: 32000, hsMin: 25000, hsMax: 45000 },
      EWS: { aiMin: 5000, aiMax: 9000, hsMin: 8000, hsMax: 14000 }
    }
  },
  {
    id: "coep-it",
    collegeName: "College of Engineering, Pune (COEP)",
    branch: "Information Technology",
    state: "Maharashtra",
    location: "Shivajinagar, Pune",
    tier: 2,
    placements: "13.5 LPA Avg",
    fees: "₹1.15 Lakhs/year",
    institutionType: "State Government College",
    categoryCutoffs: {
      General: { aiMin: 3000, aiMax: 8500, hsMin: 5000, hsMax: 13000 },
      OBC: { aiMin: 8000, aiMax: 16000, hsMin: 11000, hsMax: 22000 },
      SC: { aiMin: 15000, aiMax: 28000, hsMin: 22000, hsMax: 40000 },
      ST: { aiMin: 22000, aiMax: 38000, hsMin: 30000, hsMax: 55000 },
      EWS: { aiMin: 7000, aiMax: 11000, hsMin: 10000, hsMax: 18000 }
    }
  },
  {
    id: "ju-cse",
    collegeName: "Jadavpur University, Kolkata",
    branch: "Computer Science Engineering",
    state: "West Bengal",
    location: "Kolkata, West Bengal",
    tier: 1,
    placements: "20.2 LPA Avg",
    fees: "₹10,000/year (Extremely Low Cost)",
    institutionType: "State Government College",
    categoryCutoffs: {
      General: { aiMin: 80, aiMax: 450, hsMin: 150, hsMax: 1200 },
      OBC: { aiMin: 450, aiMax: 1200, hsMin: 1200, hsMax: 3500 },
      SC: { aiMin: 1200, aiMax: 3500, hsMin: 3500, hsMax: 9500 },
      ST: { aiMin: 2500, aiMax: 6000, hsMin: 6000, hsMax: 15000 },
      EWS: { aiMin: 400, aiMax: 900, hsMin: 1000, hsMax: 2500 }
    }
  },
  {
    id: "ju-it",
    collegeName: "Jadavpur University, Kolkata",
    branch: "Information Technology",
    state: "West Bengal",
    location: "Kolkata, West Bengal",
    tier: 1,
    placements: "18.0 LPA Avg",
    fees: "₹10,000/year",
    institutionType: "State Government College",
    categoryCutoffs: {
      General: { aiMin: 200, aiMax: 800, hsMin: 500, hsMax: 2000 },
      OBC: { aiMin: 800, aiMax: 2200, hsMin: 2000, hsMax: 5500 },
      SC: { aiMin: 2200, aiMax: 5000, hsMin: 5000, hsMax: 12000 },
      ST: { aiMin: 4000, aiMax: 9000, hsMin: 8000, hsMax: 20000 },
      EWS: { aiMin: 600, aiMax: 1500, hsMin: 1500, hsMax: 4000 }
    }
  },
  {
    id: "rvce-cse",
    collegeName: "R.V. College of Engineering (RVCE)",
    branch: "Computer Science Engineering",
    state: "Karnataka",
    location: "Bengaluru, Karnataka",
    tier: 2,
    placements: "15.0 LPA Avg",
    fees: "₹2.5 Lakhs/year",
    institutionType: "Private Institution",
    categoryCutoffs: {
      General: { aiMin: 1000, aiMax: 5000, hsMin: 2000, hsMax: 8500 },
      OBC: { aiMin: 3500, aiMax: 9000, hsMin: 6000, hsMax: 15000 },
      SC: { aiMin: 8000, aiMax: 17000, hsMin: 12000, hsMax: 28000 },
      ST: { aiMin: 10000, aiMax: 22000, hsMin: 15000, hsMax: 35000 },
      EWS: { aiMin: 3000, aiMax: 7000, hsMin: 4500, hsMax: 11000 }
    }
  },
  {
    id: "vit-cse",
    collegeName: "Vellore Institute of Technology (VIT)",
    branch: "Computer Science Engineering",
    state: "Tamil Nadu",
    location: "Vellore, Tamil Nadu",
    tier: 2,
    placements: "9.2 LPA Avg",
    fees: "₹1.9 Lakhs/year",
    institutionType: "Private Institution",
    categoryCutoffs: {
      General: { aiMin: 2000, aiMax: 15000, hsMin: 2000, hsMax: 15000 },
      OBC: { aiMin: 4000, aiMax: 22000, hsMin: 4000, hsMax: 22000 },
      SC: { aiMin: 10000, aiMax: 45000, hsMin: 10000, hsMax: 45000 },
      ST: { aiMin: 15000, aiMax: 60000, hsMin: 15000, hsMax: 60000 },
      EWS: { aiMin: 3500, aiMax: 20000, hsMin: 3500, hsMax: 20000 }
    }
  },
  {
    id: "mit-cse",
    collegeName: "Manipal Institute of Technology (MIT)",
    branch: "Computer Science Engineering",
    state: "Karnataka",
    location: "Manipal, Karnataka",
    tier: 2,
    placements: "12.5 LPA Avg",
    fees: "₹3.35 Lakhs/year",
    institutionType: "Private Institution",
    categoryCutoffs: {
      General: { aiMin: 3000, aiMax: 18000, hsMin: 3000, hsMax: 18000 },
      OBC: { aiMin: 6000, aiMax: 25000, hsMin: 6000, hsMax: 25000 },
      SC: { aiMin: 15000, aiMax: 50000, hsMin: 15000, hsMax: 50000 },
      ST: { aiMin: 20000, aiMax: 75000, hsMin: 20000, hsMax: 75000 },
      EWS: { aiMin: 5000, aiMax: 20000, hsMin: 5000, hsMax: 20000 }
    }
  },
  {
    id: "vjti-cse",
    collegeName: "Veermata Jijabai Technological Institute (VJTI)",
    branch: "Computer Science Engineering",
    state: "Maharashtra",
    location: "Matunga, Mumbai",
    tier: 1,
    placements: "18.3 LPA Avg",
    fees: "₹85,000/year",
    institutionType: "State Government College",
    categoryCutoffs: {
      General: { aiMin: 1000, aiMax: 4500, hsMin: 2000, hsMax: 8000 },
      OBC: { aiMin: 3500, aiMax: 8000, hsMin: 6000, hsMax: 14000 },
      SC: { aiMin: 8000, aiMax: 16000, hsMin: 12000, hsMax: 25000 },
      ST: { aiMin: 11000, aiMax: 24000, hsMin: 18000, hsMax: 35000 },
      EWS: { aiMin: 2500, aiMax: 6500, hsMin: 5000, hsMax: 11000 }
    }
  },
  {
    id: "bit-mesra-cse",
    collegeName: "Birla Institute of Technology, Mesra",
    branch: "Computer Science Engineering",
    state: "Jharkhand",
    location: "Ranchi, Jharkhand",
    tier: 2,
    placements: "13.2 LPA Avg",
    fees: "₹3.0 Lakhs/year",
    institutionType: "GFTI",
    categoryCutoffs: {
      General: { aiMin: 4000, aiMax: 12000, hsMin: 10000, hsMax: 25000 },
      OBC: { aiMin: 8000, aiMax: 18000, hsMin: 15000, hsMax: 38000 },
      SC: { aiMin: 15000, aiMax: 32000, hsMin: 30000, hsMax: 65000 },
      ST: { aiMin: 20000, aiMax: 45000, hsMin: 40000, hsMax: 90000 },
      EWS: { aiMin: 6000, aiMax: 15000, hsMin: 12000, hsMax: 30000 }
    }
  },
  {
    id: "nit-silchar-cse",
    collegeName: "National Institute of Technology, Silchar",
    branch: "Computer Science Engineering",
    state: "Assam",
    location: "Silchar, Assam",
    tier: 2,
    placements: "14.5 LPA Avg",
    fees: "₹1.4 Lakhs/year",
    institutionType: "NIT",
    categoryCutoffs: {
      General: { aiMin: 5000, aiMax: 14000, hsMin: 15000, hsMax: 35000 },
      OBC: { aiMin: 9000, aiMax: 22000, hsMin: 25000, hsMax: 58000 },
      SC: { aiMin: 16000, aiMax: 35000, hsMin: 40000, hsMax: 85000 },
      ST: { aiMin: 22000, aiMax: 48000, hsMin: 50000, hsMax: 110000 },
      EWS: { aiMin: 7000, aiMax: 17000, hsMin: 18000, hsMax: 45000 }
    }
  },
  {
    id: "nit-calicut-cse",
    collegeName: "National Institute of Technology, Calicut",
    branch: "Computer Science Engineering",
    state: "Kerala",
    location: "Calicut, Kerala",
    tier: 1,
    placements: "19.0 LPA Avg",
    fees: "₹1.5 Lakhs/year",
    institutionType: "NIT",
    categoryCutoffs: {
      General: { aiMin: 1000, aiMax: 4200, hsMin: 4000, hsMax: 11000 },
      OBC: { aiMin: 3000, aiMax: 7500, hsMin: 8000, hsMax: 20000 },
      SC: { aiMin: 6000, aiMax: 13000, hsMin: 14000, hsMax: 35000 },
      ST: { aiMin: 8000, aiMax: 18000, hsMin: 20000, hsMax: 50000 },
      EWS: { aiMin: 2500, aiMax: 5500, hsMin: 6000, hsMax: 15000 }
    }
  },
  
  // --- newly added GFTIs ---
  {
    id: "pec-chd-cse",
    collegeName: "Punjab Engineering College, Chandigarh (PEC)",
    branch: "Computer Science Engineering",
    state: "Chandigarh",
    location: "Sector 12, Chandigarh",
    tier: 1,
    placements: "15.8 LPA Avg",
    fees: "₹1.76 Lakhs/year",
    institutionType: "GFTI",
    categoryCutoffs: {
      General: { aiMin: 3000, aiMax: 12500, hsMin: 6000, hsMax: 18000 },
      OBC: { aiMin: 8000, aiMax: 22000, hsMin: 12000, hsMax: 36000 },
      SC: { aiMin: 15000, aiMax: 45000, hsMin: 24000, hsMax: 70000 },
      ST: { aiMin: 22000, aiMax: 65000, hsMin: 35000, hsMax: 95000 },
      EWS: { aiMin: 6000, aiMax: 16000, hsMin: 9000, hsMax: 24000 }
    }
  },
  {
    id: "jnu-cse",
    collegeName: "Jawaharlal Nehru University, New Delhi (JNU)",
    branch: "Computer Science Engineering",
    state: "Delhi",
    location: "New Delhi",
    tier: 1,
    placements: "11.5 LPA Avg",
    fees: "₹60,000/year",
    institutionType: "GFTI",
    categoryCutoffs: {
      General: { aiMin: 2500, aiMax: 16500, hsMin: 2500, hsMax: 16500 },
      OBC: { aiMin: 8000, aiMax: 2801, hsMin: 8000, hsMax: 28000 },
      SC: { aiMin: 16000, aiMax: 55000, hsMin: 16000, hsMax: 55000 },
      ST: { aiMin: 24000, aiMax: 85000, hsMin: 24000, hsMax: 85000 },
      EWS: { aiMin: 7000, aiMax: 21000, hsMin: 7000, hsMax: 21000 }
    }
  },

  // --- newly added Central Universities ---
  {
    id: "du-cse",
    collegeName: "University of Delhi (Faculty of Technology)",
    branch: "Computer Science Engineering",
    state: "Delhi",
    location: "New Delhi",
    tier: 1,
    placements: "12.2 LPA Avg",
    fees: "₹2.1 Lakhs/year",
    institutionType: "Central University",
    categoryCutoffs: {
      General: { aiMin: 1500, aiMax: 18500, hsMin: 1500, hsMax: 18500 },
      OBC: { aiMin: 6000, aiMax: 32000, hsMin: 6000, hsMax: 32000 },
      SC: { aiMin: 12000, aiMax: 65000, hsMin: 12000, hsMax: 65000 },
      ST: { aiMin: 18000, aiMax: 95000, hsMin: 18000, hsMax: 95000 },
      EWS: { aiMin: 5000, aiMax: 24000, hsMin: 5000, hsMax: 24000 }
    }
  },
  {
    id: "jmi-cse",
    collegeName: "Jamia Millia Islamia, New Delhi (JMI)",
    branch: "Computer Science Engineering",
    state: "Delhi",
    location: "Jamia Nagar, New Delhi",
    tier: 1,
    placements: "10.8 LPA Avg",
    fees: "₹18,000/year (Very Minimal)",
    institutionType: "Central University",
    categoryCutoffs: {
      General: { aiMin: 800, aiMax: 26000, hsMin: 800, hsMax: 26000 },
      OBC: { aiMin: 3000, aiMax: 42000, hsMin: 3000, hsMax: 42000 },
      SC: { aiMin: 9000, aiMax: 85000, hsMin: 9000, hsMax: 85000 },
      ST: { aiMin: 15000, aiMax: 110000, hsMin: 15000, hsMax: 110000 },
      EWS: { aiMin: 2200, aiMax: 35000, hsMin: 2200, hsMax: 35000 }
    }
  },

  // --- newly added State Government Colleges ---
  {
    id: "hbtu-cse",
    collegeName: "Harcourt Butler Technical University, Kanpur (HBTU)",
    branch: "Computer Science Engineering",
    state: "Uttar Pradesh",
    location: "Kanpur, Uttar Pradesh",
    tier: 1,
    placements: "11.5 LPA Avg",
    fees: "₹1.35 Lakhs/year",
    institutionType: "State Government College",
    categoryCutoffs: {
      General: { aiMin: 4000, aiMax: 21500, hsMin: 8000, hsMax: 34500 },
      OBC: { aiMin: 10000, aiMax: 35000, hsMin: 15000, hsMax: 55000 },
      SC: { aiMin: 22000, aiMax: 75000, hsMin: 30000, hsMax: 110000 },
      ST: { aiMin: 35000, aiMax: 110000, hsMin: 50000, hsMax: 180000 },
      EWS: { aiMin: 6000, aiMax: 26000, hsMin: 10000, hsMax: 45000 }
    }
  },
  {
    id: "igdtuw-cse",
    collegeName: "Indira Gandhi Delhi Technical University for Women (IGDTUW)",
    branch: "Computer Science Engineering",
    state: "Delhi",
    location: "Kashmere Gate, Delhi",
    tier: 1,
    placements: "18.5 LPA Avg (Spectacular Women Placements)",
    fees: "₹1.15 Lakhs/year",
    institutionType: "State Government College",
    categoryCutoffs: {
      General: { aiMin: 3000, aiMax: 22000, hsMin: 10000, hsMax: 48000 },
      OBC: { aiMin: 12000, aiMax: 45000, hsMin: 25000, hsMax: 85000 },
      SC: { aiMin: 20000, aiMax: 85000, hsMin: 45000, hsMax: 160000 },
      ST: { aiMin: 35000, aiMax: 120000, hsMin: 70000, hsMax: 220000 },
      EWS: { aiMin: 8000, aiMax: 32000, hsMin: 15000, hsMax: 65000 }
    }
  },

  // --- newly added Private Institutions ---
  {
    id: "bits-p-cse",
    collegeName: "Birla Institute of Technology and Science, Pilani (BITS)",
    branch: "Computer Science Engineering",
    state: "Rajasthan",
    location: "Pilani, Rajasthan",
    tier: 1,
    placements: "28.5 LPA Avg (Peer Group equivalent to Top IITs)",
    fees: "₹5.1 Lakhs/year",
    institutionType: "Private Institution",
    categoryCutoffs: {
      General: { aiMin: 100, aiMax: 2500, hsMin: 100, hsMax: 2500 },
      OBC: { aiMin: 500, aiMax: 4500, hsMin: 500, hsMax: 4500 },
      SC: { aiMin: 1500, aiMax: 9000, hsMin: 1500, hsMax: 9000 },
      ST: { aiMin: 3000, aiMax: 15000, hsMin: 3000, hsMax: 15000 },
      EWS: { aiMin: 400, aiMax: 3500, hsMin: 400, hsMax: 3500 }
    }
  },
  {
    id: "thapar-cse",
    collegeName: "Thapar Institute of Engineering and Technology (TIET)",
    branch: "Computer Science Engineering",
    state: "Punjab",
    location: "Patiala, Punjab",
    tier: 2,
    placements: "11.1 LPA Avg",
    fees: "₹4.5 Lakhs/year",
    institutionType: "Private Institution",
    categoryCutoffs: {
      General: { aiMin: 5000, aiMax: 48000, hsMin: 8000, hsMax: 75000 },
      OBC: { aiMin: 12000, aiMax: 85000, hsMin: 18000, hsMax: 120000 },
      SC: { aiMin: 22000, aiMax: 130000, hsMin: 35000, hsMax: 190000 },
      ST: { aiMin: 35000, aiMax: 180000, hsMin: 55000, hsMax: 240000 },
      EWS: { aiMin: 8000, aiMax: 65000, hsMin: 12000, hsMax: 95000 }
    }
  },
  {
    id: "srm-cse",
    collegeName: "SRM Institute of Science and Technology, Chennai",
    branch: "Computer Science Engineering",
    state: "Tamil Nadu",
    location: "Kattankulathur, Chennai",
    tier: 2,
    placements: "7.8 LPA Avg",
    fees: "₹2.6 Lakhs/year",
    institutionType: "Private Institution",
    categoryCutoffs: {
      General: { aiMin: 5000, aiMax: 92000, hsMin: 5000, hsMax: 92000 },
      OBC: { aiMin: 12000, aiMax: 140000, hsMin: 12000, hsMax: 140000 },
      SC: { aiMin: 25000, aiMax: 190000, hsMin: 25000, hsMax: 190000 },
      ST: { aiMin: 40000, aiMax: 240000, hsMin: 40000, hsMax: 240000 },
      EWS: { aiMin: 10000, aiMax: 110000, hsMin: 10000, hsMax: 110000 }
    }
  },
  {
    id: "lpu-cse",
    collegeName: "Lovely Professional University (LPU)",
    branch: "Computer Science Engineering",
    state: "Punjab",
    location: "Phagwara, Punjab",
    tier: 3,
    placements: "6.2 LPA Avg",
    fees: "₹1.4 Lakhs/year",
    institutionType: "Private Institution",
    categoryCutoffs: {
      General: { aiMin: 10000, aiMax: 195000, hsMin: 10000, hsMax: 195000 },
      OBC: { aiMin: 20000, aiMax: 250000, hsMin: 20000, hsMax: 250000 },
      SC: { aiMin: 35000, aiMax: 320000, hsMin: 35000, hsMax: 320000 },
      ST: { aiMin: 50000, aiMax: 380000, hsMin: 50000, hsMax: 380000 },
      EWS: { aiMin: 15000, aiMax: 220000, hsMin: 15000, hsMax: 220000 }
    }
  }
];

// Helper to search and filter colleges programmatically
export function findEligibleColleges(
  rank: number,
  category: "General" | "OBC" | "SC" | "ST" | "EWS",
  branchPreference: string,
  state: string,
  quota?: string
) {
  return SAMPLE_COLLEGES.map((college) => {
    // Determine bounds
    const limits = college.categoryCutoffs[category] || college.categoryCutoffs["General"];
    
    // Check quota logic: if student's state matches college state, we can consider home state quota
    const isHomeState = state.toLowerCase().trim() === college.state.toLowerCase().trim();
    const useHS = (quota === "Home State") || (isHomeState && quota !== "Other State");

    const min = useHS ? limits.hsMin : limits.aiMin;
    const max = useHS ? limits.hsMax : limits.aiMax;

    // Calculate dynamic similarity of branch
    const targetBranch = branchPreference?.toLowerCase() || "";
    const currentBranch = college.branch.toLowerCase();
    const isExactBranch = currentBranch.includes(targetBranch) || targetBranch.includes(currentBranch);

    // Calculate probability
    let probability = 0;
    let chance: "Safe" | "Moderate" | "Difficult" = "Difficult";

    if (rank <= min) {
      probability = 95 - Math.min(10, (rank / min) * 10); // Super high safety
      chance = "Safe";
    } else if (rank <= max) {
      // Linear interpolation between min and max
      const percentRange = (rank - min) / (max - min);
      probability = 85 - percentRange * 45; // 40% to 85% probability
      chance = probability >= 65 ? "Safe" : "Moderate";
    } else {
      // Rank is high but student may have an outside chance if close
      const overage = rank - max;
      if (overage < max * 0.4) {
        probability = 30 - (overage / (max * 0.4)) * 25; // 5% to 30%
        chance = "Difficult";
      } else {
        probability = Math.max(1, 5 - (overage / max) * 2);
        chance = "Difficult";
      }
    }

    // Adjust probability based on exact branch alignment
    if (!isExactBranch && targetBranch) {
      probability = Math.max(1, probability - 15);
      if (chance === "Safe" && probability < 70) chance = "Moderate";
      if (chance === "Moderate" && probability < 40) chance = "Difficult";
    }

    return {
      college,
      min,
      max,
      probability: Math.round(probability),
      chance,
      expectedCutoffRange: `${min} - ${max}`
    };
  });
}
