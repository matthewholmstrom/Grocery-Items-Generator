/* 
    SETUP 
*/
require('dotenv').config();
const express = require('express');
const app = express();
PORT = 1992;
const db = require('./database/db-connector')
app.use(express.json());

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Handlebars
const { engine } = require('express-handlebars');
var exphbs = require('express-handlebars');     // Import express-handlebars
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




// mock AI logic
function generateSuggestionsFromProfile({ diet_type, goal, allergies }) {

    // base pool of meal templates by diet
    const mealLibrary = {
        pescatarian: [
            {
                meal_name: "Grilled salmon + greens",
                grocery_items: [
                    "salmon fillet",
                    "baby spinach",
                    "olive oil",
                    "lemon",
                    "cherry tomatoes"
                ],
                why: "High protein fish, light veggies"
            },
            {
                meal_name: "Tuna avocado lettuce wraps",
                grocery_items: [
                    "canned tuna in water",
                    "avocado",
                    "romaine lettuce",
                    "cucumber",
                    "black pepper"
                ],
                why: "Low carb, filling fats"
            }
        ],
        vegetarian: [
            {
                meal_name: "Greek yogurt bowl",
                grocery_items: [
                    "plain Greek yogurt",
                    "blueberries",
                    "strawberries",
                    "chia seeds",
                    "almonds"
                ],
                why: "High protein dairy, fiber from fruit"
            },
            {
                meal_name: "Lentil veggie soup",
                grocery_items: [
                    "dry lentils",
                    "carrots",
                    "celery",
                    "onion",
                    "vegetable broth"
                ],
                why: "Plant protein + fiber"
            }
        ],
        vegan: [
            {
                meal_name: "Tofu stir fry",
                grocery_items: [
                    "firm tofu",
                    "broccoli",
                    "bell peppers",
                    "snap peas",
                    "low-sodium soy sauce"
                ],
                why: "Plant protein, micronutrients"
            },
            {
                meal_name: "Chickpea salad bowl",
                grocery_items: [
                    "canned chickpeas",
                    "arugula",
                    "cucumber",
                    "tomatoes",
                    "olive oil"
                ],
                why: "Protein + fiber, no animal products"
            }
        ],
        none: [
            {
                meal_name: "Chicken rice bowl",
                grocery_items: [
                    "chicken breast",
                    "brown rice",
                    "broccoli",
                    "olive oil",
                    "garlic"
                ],
                why: "Balanced carbs + lean protein"
            },
            {
                meal_name: "Egg white scramble + toast",
                grocery_items: [
                    "egg whites",
                    "spinach",
                    "whole grain bread",
                    "tomatoes",
                    "feta cheese"
                ],
                why: "High protein breakfast"
            }
        ]
    };

    // pick meals from the user's diet_type list, if none, returns none
    let baseMeals = mealLibrary[diet_type] || mealLibrary["none"];

    // filter out allergens from grocery item lists
    let allergyList = [];
    if (allergies && allergies.trim() !== "") {
        allergyList = allergies.toLowerCase().split(',').map(s => s.trim());
    }

    const safeMeals = baseMeals.map(meal => {
        const safeItems = meal.grocery_items.filter(item => {
            // reject if any allergen word appears in item
            return !allergyList.some(allergen => item.toLowerCase().includes(allergen));
        });

        return {
            meal_name: meal.meal_name,
            why_it_fits_goal: explainWhy(goal, meal.why),
            grocery_items: safeItems
        };
    });

    return safeMeals;
}

function explainWhy(goal, baseWhy) {
    if (goal === "lose_weight") {
        return baseWhy + " and supports weight loss by focusing on lean protein / fiber / lower calorie density.";
    } else if (goal === "gain_weight") {
        return baseWhy + " and supports healthy weight gain with calorie-dense ingredients.";
    } else {
        return baseWhy + " and supports general balance/maintenance.";
    }
}

// AI-suggestions route
app.get('/ai-suggestions/:userId', (req, res) => {
    const userId = req.params.userId;

    const sql = `
        SELECT diet_type, allergies, goal
        FROM profiles
        WHERE users_id = ?;
    `;

    db.pool.query(sql, [userId], (err, results) => {
        if (err) {
            console.error("DB error:", err);
            return res.status(500).json({ error: "Database error." });
        }

        if (results.length === 0) {
            return res.status(404).json({ error: "Profile not found for that user_id." });
        }

        const { diet_type, allergies, goal } = results[0];

        // AI suggestions 
        const suggestions = generateSuggestionsFromProfile({
            diet_type,
            goal,
            allergies
        });

        // respond in a clean JSON 
        return res.json({
            users_id: userId,
            profile: { diet_type, goal, allergies },
            grocery_suggestions: suggestions
        });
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

app.get('/homepage', (req, res) => {
  res.render('index');
});




/*
    LISTENER
*/
app.listen(PORT, function(){
    console.log('Express started on http://localhost:' + PORT + '; press Ctrl-C to terminate.')
});
