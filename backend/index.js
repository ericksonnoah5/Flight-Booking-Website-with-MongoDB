var express = require("express");
var cors = require("cors");
var app = express();
var fs = require("fs");
var bodyParser = require("body-parser");

app.use(cors());
app.use(bodyParser.json());

const port = "8080";
const host = "localhost";

const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";
const dbName = "aethera_airways";
const client = new MongoClient(url);
const db = client.db(dbName);

const usersCollection = db.collection("Users");
const flightsCollection = db.collection("Flights");
const bookingsCollection = db.collection("Bookings");

app.listen(port, () => {
  console.log("App listening at http://%s:%s", host, port);
});

app.post("/auth/login", async (req, res) => {
  await client.connect();

  console.log("It is Running");

  let email = req.body.email;
  let pass = req.body.password;

  let user = null;
  user = await usersCollection.findOne({
    email: email,
    password: pass,
  });

  if (user == null) {
    console.log("Login Failed");
    res.status(401).send("Invalid email or password");
  } else {
    console.log("Login Complete");
    res.status(200).send("Login successful");
  }
});

app.post("/auth/signup", async (req, res) => {
  await client.connect();

  console.log("It is Running");
  let name = req.body.name;
  let email = req.body.email;
  let pass = req.body.password;

  let user = null;
  user = await usersCollection.findOne({
    email: email,
  });

  if (user == null) {
    let newUser = {
      email: email,
      password: pass,
      name: name,
    };
    let result = await usersCollection.insertOne(newUser);
    console.log("Created User");
    res.status(200).send({
      message: "Login successful",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        pass: newUser.pass,
      },
    });
  } else {
    console.log("User Already Exists");
    res.status(401).send("User Already Exists");
  }
});

app.get("/flights", async (req, res) => {
  await client.connect();

  console.log("It is Running");

  const results = await flightsCollection.find({}).limit(1000).toArray();

  console.log(results);

  res.status(200);
  res.send(results);
});

app.get("/flights/:id", async (req, res) => {
  await client.connect();

  const flight = await flightsCollection.findOne({
    id: Number(req.params.id),
  });

  res.json(flight);

  console.log("It is Running");
});

//todo1
app.post("/bookings", async (req, res) => {
  await client.connect();

  var confirmationNumber = 0;

  do {
    confirmationNumber = Math.floor(Math.random() * 900000 + 100000);
    
    let test = await bookingsCollection.findOne({
      confirmationNumber: confirmationNumber,
    });

    if (test == null) {
      break;
    }
  } while (confirmationNumber < 100000 || confirmationNumber > 999999);

  const flight = await flightsCollection.findOne({
    id: Number(req.body.flightId),
  });

  console.log("Price: $" + req.body.totalAmount)

  let newBooking = {
    confirmationNumber: confirmationNumber,
    flightNumber:flight.flightNumber,
    passengers:req.body.passengers,
    totalAmount:req.body.totalAmount,
    seatsBooked:req.body.seatsBooked,
    createdAt:req.body.createdAt,
  };

  console.log(flight.seats.economy.available);

  flight.seats.economy.available = flight.seats.economy.available - req.body.seatsBooked.economy;
  flight.seats.premiumEconomy.available = flight.seats.premiumEconomy.available - req.body.seatsBooked.premiumEconomy;
  flight.seats.firstClass.available = flight.seats.firstClass.available - req.body.seatsBooked.firstClass;

  console.log(flight.seats.economy.available);

  await flightsCollection.updateOne({id: Number(flight.id)}, {$set: flight});

  let result = await bookingsCollection.insertOne(newBooking);

  res.json(newBooking);

  console.log("Created new booking")

  console.log("It is Running");
});

app.get("/bookings/confirmation/:confirmationNumber", async (req, res) => {
  await client.connect();

  const booking = await bookingsCollection.findOne({
    confirmationNumber: Number(req.params.confirmationNumber),
  });

  if (booking != null) {
    res.status(200);
    res.json(booking);
  } else {
    res.status(404);
  }

  console.log("It is Running");
});
