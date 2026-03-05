const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Mock database
const mockChallans = [
  { challanNumber: 'CH12345', vehicleNumber: 'DL1CAB1234', amount: 500, status: 'PENDING' },
  { challanNumber: 'CH67890', vehicleNumber: 'MH02XY5678', amount: 1000, status: 'PENDING' }
];

// 1. Fetch Challan Endpoint (Mock)
app.get('/api/challans', (req, res) => {
  const { vehicleNumber, challanNumber } = req.query;

  if (!vehicleNumber && !challanNumber) {
    return res.status(400).json({ error: 'Please provide vehicleNumber or challanNumber' });
  }

  let foundChallans = mockChallans;

  if (vehicleNumber) {
    foundChallans = foundChallans.filter(c => c.vehicleNumber === vehicleNumber);
  }

  if (challanNumber) {
    foundChallans = foundChallans.filter(c => c.challanNumber === challanNumber);
  }

  if (foundChallans.length === 0) {
    return res.status(404).json({ message: 'No pending challans found.' });
  }

  res.json({
    message: 'Challans fetched successfully',
    challans: foundChallans,
    lokAdalatInfo: 'Next Lok Adalat is scheduled for 15th next month. You can apply for a reduction.'
  });
});

// Mock lawyers database (Directory/Matching Platform)
const mockLawyers = [
  { id: 'lawyer_1', name: 'Ravi Kumar', expertise: 'Corporate' },
  { id: 'lawyer_2', name: 'Sunita Sharma', expertise: 'Civil' }
];

// 2. Book Lawyer Call Endpoint
app.post('/api/consultations/book', (req, res) => {
  const { clientId, lawyerId, scheduledAt, expertise } = req.body;

  if (!clientId || !lawyerId || !scheduledAt || !expertise) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const lawyer = mockLawyers.find(l => l.id === lawyerId);

  if (!lawyer) {
    return res.status(404).json({ error: 'Lawyer not found in directory' });
  }

  if (lawyer.expertise !== expertise) {
    return res.status(400).json({ error: 'Lawyer expertise does not match requested expertise' });
  }

  // In a real application, this would save to the database
  const consultation = {
    id: `consult_${Date.now()}`,
    clientId,
    lawyerId,
    expertise,
    scheduledAt,
    status: 'SCHEDULED',
    createdAt: new Date().toISOString()
  };

  res.status(201).json({
    message: 'Consultation booked successfully',
    consultation
  });
});

// Start the server
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

module.exports = app;
