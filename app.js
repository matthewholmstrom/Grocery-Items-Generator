/* 
    SETUP 
*/
require('dotenv').config();
const express = require('express');
const app = express();
PORT = 8719;
const db = require('./database/db-connector')
app.use(express.json());
const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI("");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Handlebars
const { engine } = require('express-handlebars');
var exphbs = require('express-handlebars');    
app.engine('.hbs', engine({extname: ".hbs"}));
app.set('view engine', '.hbs');

// Static Files
app.use(express.static('public'));

/* 
    ROUTES
*/
// Test database
app.get('/test-db', (req, res) => {
    // Define queries
    query1 = 'DROP TABLE IF EXISTS diagnostic;';
    query2 = 'CREATE TABLE diagnostic(id INT PRIMARY KEY AUTO_INCREMENT, text VARCHAR(255) NOT NULL);';
    query3 = 'INSERT INTO diagnostic (text) VALUES ("MySQL is working!")';
    query4 = 'SELECT * FROM diagnostic;';
    
    // Execute every query in an asynchronous manner, we want each query to finish before the next one starts

    // DROP TABLE...
    db.pool.query(query1, function (err, results, fields){

        // CREATE TABLE...
        db.pool.query(query2, function(err, results, fields){

            // INSERT INTO...
            db.pool.query(query3, function(err, results, fields){

                // SELECT *...
                db.pool.query(query4, function(err, results, fields){

                    // Send the results to the browser
                    let base = "<h1>MySQL Results:</h1>"
                    res.send(base + JSON.stringify(results));
                });
            });
        });
    });
});

const userRoutes = require('./routes/userRoutes');
const profileRoutes = require('./routes/profileRoutes');
const groceryListRoutes = require('./routes/groceryListRoutes');
const groceryListItemRoutes = require('./routes/groceryListItemRoutes');


app.use('/', userRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/grocery-lists', groceryListRoutes);
app.use('/api/grocery-list-items', groceryListItemRoutes);

function cleanAIJson(text) {
    if (!text) return text;
  
    // Strip markdown code fences like ```json ... ``` or ```
    return text
      .replace(/```json/i, '')
      .replace(/```/g, '')
      .trim();
  }
  

  async function generateGroceryListFromProfileLLM(profile) {
    const { diet_type = 'none', allergies = '', goal = 'maintain', weekly_budget = 50 } = profile;
  
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  
    const prompt = `
  You are a helpful nutrition assistant.
  
  Generate a 1-week grocery list as **pure JSON**.
  
  Constraints:
  - Diet: ${diet_type}
  - Allergies/avoid: ${allergies || 'none'}
  - Goal: ${goal} (e.g., lose_weight, gain_weight, maintain)
  - Weekly budget: about $${weekly_budget}
  - Maximum 25 items.
  
  Rules:
  - Only normal, affordable items from a typical US grocery store.
  - Prefer whole foods and simple ingredients.
  - Completely avoid any allergens listed.
  - Keep notes brief (1 short phrase).
  
  Output format:
  Return ONLY a JSON object, no backticks, no markdown, no explanation.
  
  The JSON **must** have exactly this structure:
  
  {
    "items": [
      { "name": string, "qty": string, "notes": string }
    ]
  }
  `;
  
    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    });
  
    const rawText = result.response.candidates[0].content.parts
      .map((p) => p.text || '')
      .join('');
  
    const cleaned = cleanAIJson(rawText);
  
    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      console.error("AI JSON parse error:", err, "\nRAW:", rawText);
      throw err;
    }
  
    // Just return items; ignore everything else even if it sneaks in
    return parsed.items || [];
  }
  


app.get('/ai-suggestions/:userId', (req, res) => {
    const userId = req.params.userId;
  
    const sql = `
        SELECT diet_type, allergies, goal
        FROM profiles
        WHERE users_id = ?;
    `;
  
    db.pool.query(sql, [userId], async (err, results) => {
      if (err) {
        console.error("DB error:", err);
        return res.status(500).json({ error: "Database error." });
      }
  
      if (results.length === 0) {
        return res.status(404).json({ error: "Profile not found for that user_id." });
      }
  
      const { diet_type, allergies, goal } = results[0];
  
      try {
        const groceryList = await generateGroceryListFromProfileLLM({
          diet_type,
          goal,
          allergies
        });
  
        return res.json({
          users_id: userId,
          profile: { diet_type, goal, allergies },
          grocery_list: groceryList      // <- this is what frontend will use
        });
      } catch (e) {
        console.error("AI error:", e);
        return res.status(500).json({ error: "AI suggestion service failed." });
      }
    });
  });
  

app.get('/ai/health', (_req, res) => {
    res.json({ ok: true, service: 'ai', version: '0.1.0' });
  });
  
const externalRouter = require('./src/routes/external');
app.use('/ext', externalRouter);

app.get('/ai-suggestions-view/:userId', (req, res) => {
    const { userId } = req.params;
    res.render('ai_suggestions', { userId });
  });

  // Renders the homepage
  app.get('/homepage', (req, res) => {
    res.render('index');
  });

  // Renders the profile settings page
app.get('/profile_settings', async (req, res) => {
    const sql = `SELECT * FROM profiles`;
    try {
        const [rows] = await db.pool.promise().query(sql);
        res.render('profile_settings', { data: rows });
    } catch (err) {
        res.status(500).send(`Error fetching profile settings: ${err.message}`);
    }
});
/*
    LISTENER
*/
app.listen(PORT, function(){
    console.log('Express started on http://localhost:' + PORT + '; press Ctrl-C to terminate.')
});
