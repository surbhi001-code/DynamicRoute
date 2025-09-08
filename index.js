const express=require("express");
const app=express();
const PORT=5000;
app.get('/welcome/:username', (req, res) => {
  const { username } = req.params; 
  const { role } = req.query;
  const userRole = role || 'Guest'; 
  res.send(`Welcome ${username}, your role is ${userRole}`);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});