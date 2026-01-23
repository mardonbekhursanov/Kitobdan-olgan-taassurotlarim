const express = require("express")
const app = express()
//Dotenv
require("dotenv").config()
const path = require("path")

const db = require("./models")


const session = require('express-session');
const PgSession = require('connect-pg-simple')(session);
const { Pool } = require('pg');

// Pg Pool
const pgPool = new Pool({
  connectionString: process.env.DATABASE_URL
});

//Express handlebars
const exhbs = require("express-handlebars")


// Engine Set
app.engine(".hbs", exhbs.engine({extname: ".hbs"}))
app.set("view engine", ".hbs")
app.set('views', "views")

// Session 
app.use(
  session({
    store: new PgSession({
      pool: pgPool,             
      tableName: 'session',        
      createTableIfMissing: true   
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,            
    saveUninitialized: false,  
    cookie: {
      maxAge: 1000 * 60 * 60 * 24
    }
  })
);

//Middlewares
app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(express.static(path.join(__dirname, "public")))

app.use(require("./routes"))
app.use((req, res, next)=>{
    res.render("404page", {title: "404 sahifa topilmadi", isAuth: req.session.isAuth})
})

const PORT = process.env.PORT
const start = async () => {
    await db.sequelize.sync({force: false})
    app.listen(PORT, ()=>{
        console.log(`Server is running on: http://localhost:${PORT}`);
    })
}
start()
