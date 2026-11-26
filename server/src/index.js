const express = require("express");  // express package eka import kirima
const cors = require("cors");
const axios = require("axios");

const app = express();




// Middleware
app.use(express.json());
app.use(cors());

//all currencies
app.get("/getAllCurrencies",async(req,res)=>{
  const nameURL=`https://openexchangerates.org/api/currencies.json?app_id=bbf71c2fffbc4476bc6fc8de023ef3ae`;

  
  try {
    const namesResponse = await axios.get(nameURL);
    const nameData = namesResponse.data;

  return res.json(nameData)
    
  } catch (err) {
    console.error(err);
  }
  
})

//get the target amount

app.get("/convert",async(req,res)=>{
  const { date, sourceCurrency, targetCurrency, amountInSourceCurrency } =
    req.query;

  
  try {
    
    const dataUrl = `https://openexchangerates.org/api/historical/${date}.json?app_id=bbf71c2fffbc4476bc6fc8de023ef3ae`;
    const dataResponse=await axios.get(dataUrl);
    const rates=dataResponse.data.rates;

    //rates
    const sourceRate=rates[sourceCurrency];
    const targetRate=rates[targetCurrency];

    //final target val
    const targetAmount=(targetRate/sourceRate)* amountInSourceCurrency

    return res.json(targetAmount.toFixed(2));
      
    } catch (err) {
      console.error(err);
    }
  
});
   


//listen to a Port
app.listen(5000, () => {
  console.log("Server started on port 5000");
});
