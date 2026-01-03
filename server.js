import express from "express";
import mysql, { createConnection } from "mysql2";
import path from "path";
import { fileURLToPath } from "url";
import { resourceLimits } from "worker_threads";
import cors from "cors";
import bcrypt from "bcrypt";
import { getNearbyAreas,locationGroup } from "./locationService.js";
import dotenv from 'dotenv';
dotenv.config();

const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);


const app=express();//call express.js
app.use(cors());
app.use(express.json());//stringify data

app.use(express.static(path.join(__dirname,"public")));//convert public's url to path and let express access the static files
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/html/homepage.html")); // or index.html
});//Defines the default route


//MENU ACCURATELY APPEARING ROUTE
app.get("/api/menu/:restaurantId",(req,res)=>{
        const restaurantId= req.params.restaurantId;
        const sql = "SELECT * FROM menu_items WHERE restaurant_id=? ORDER BY category"
        sqldb.query(sql,[restaurantId],(err,results)=>{
            if(err){
                console.error(err);
                return res.status(500).json({message:"Error Loading Menu"});
            }
            res.status(200).json({
                restaurantId:restaurantId,
                item_count:results.length,
                menu_items:results
            })
        })
})

//ORDER, PRICE, LOCATION POSTING
app.post("/api/orders",(req,res)=>{
    const {user_id,restaurant_id,cart,total} = req.body;
    const sql = "INSERT INTO order_history(user_id,restaurant_id,cart,total_amount,order_datetime) VALUES(?,?,?,?,NOW())"
    sqldb.query(sql,[user_id,restaurant_id,JSON.stringify(cart), total],(err,result)=>{
        if(err) {
            return res.status(500).json({message:"Order failed"});
        }
        res.status(200).json({message:"Order successful", order_id: result.insertId});
    });
})


//ALL STATIC PAGES SENDING ROUTE FROM SERVER AS RESPONSE 
app.get("/:page",(req,res)=>{
    const page=req.params.page||"homepage";
    const filePath=path.join(__dirname,"public/html",`${page}.html`);
    res.sendFile(filePath,(err)=>{
        if(err){
            res.status(404).send("Page Not Found");
        }
    });
});//defines all the custom routes

//MYSQL DB CONNECTION
const sqldb=mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});



//RESTAURANT ROUTES 
app.get("/restaurants/:userLocation",(req,res)=>{
    const userLocation=req.params.userLocation;

    const nearbyAreas=getNearbyAreas(userLocation);

    const placeholders=nearbyAreas.map(()=>'?').join(',');
    const sql=`SELECT*FROM restaurants WHERE Location in (${placeholders}) ORDER BY name`

    sqldb.query(sql,nearbyAreas,(err,results)=>{
        if(err){
            console.error(err);
            return res.status(500).json({message:"Error fetching restaurants"});
        }
        res.status(200).json({
            userLocation:userLocation,
            searchedAreas:nearbyAreas,
            restaurantCount:results.length,
            restaurants:results
        })
    })
})

//SIGNUP ROUTE
app.post("/signup",(req,res)=>{
    const {name2,email,pass,address,location}=req.body;

    if(!name2||!email||!pass||!address||!location){
        return res.status(400).json({message:"All fields required."})
    }
    try{ 
        const checkEmailSql="SELECT * FROM users WHERE Email=?";
        sqldb.query(checkEmailSql,[email],async (err,result)=>{
            if(err){console.log(err);
            return res.status(500).json({message:"Database Error"})
            }
            if(result.length>0){
                return res.status(409).json({message:"Email Already Exists. Please Login"})
            }
            const hashedPassword = await bcrypt.hash(pass,10);
        

    
        const insertSql="INSERT INTO users(Name,Email,Password,Address,Location) VALUES(?,?,?,?,?)";//variable to store sql instruction to DB
        sqldb.query(insertSql,[name2,email,hashedPassword,address,location],(err,result)=>{
            if(err){
                    console.error(err);
                    return res.status(500).json({message:"Data Not Registered. Try Again."})
        }
            res.status(201).json({message:"Signed Up Successfully.", userId:result.insertId});
        });
    });

    }catch(error){
        console.error(error);
        return res.status(500).json({message:"Server Error."})
    }
});

//LOGIN ROUTE
app.post("/login",(req,res)=>{
    const {email,pass}=req.body;

    if(!email||!pass){
        return res.status(400).json({message:"All Fields Required"})
    }

    const sql="SELECT * FROM users WHERE Email=?"
    sqldb.query(sql,[email],async (err,result)=>{
        if(err){
                    console.error(err);
                    return res.status(401).json({message:"Error. Try Again."})
        }
        if(result.length===0){
            console.error(err);
                    return res.status(401).json({message:"Email Not Found. Please Sign Up"})
        }
        const user=result[0]
        const passwordMatch= await bcrypt.compare(pass,user.Password)
        if(!passwordMatch){
            return res.status(401).json({message:"Invalid Email Or Password"})
        }
        res.status(200).json({
            message:"Login Successful",
            user:{
                id: user.id,
                name:user.Name,
                email:user.Email,
                address:user.Address,
                location:user.Location
            }
        })
    })
})
const PORT = process.env.PORT || 8800;

app.listen(PORT,()=>console.log("Server Running"));