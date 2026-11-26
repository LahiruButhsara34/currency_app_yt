import React,{useState,useEffect} from 'react'
import axios from "axios";


function MainPage() {

  // the states for the fields
  const [date, Setdate] = useState();
  const [sourceCurrency, setsourceCurrency] = useState("");
  const [targetCurrency, settargetCurrency] = useState("");
  const [amountInSourceCurrency, setamountInSourceCurrency] = useState(0);
  const [amountInTargetCurrency, setamountInTargetCurrency] = useState(0);
  const [currencyNames, setcurrencyNames] = useState([]);
  const [loading, setLoading] = useState(true);


  //handleSubmit  method
  const handleSubmit=async (e)=>{
     e.preventDefault();
     try {
      const responce = await axios.get("http://localhost:5000/convert", {
        params: {
          date,
          sourceCurrency,
          targetCurrency,
          amountInSourceCurrency,
        },
      });
       setamountInTargetCurrency(responce.data);
       setLoading(false);
      }catch (err) {
       console.error(err);
     }
    
  };
 
  //get all the currencies
  useEffect(() => {
    const getCurrencyNames = async () => {
      try {
        const responce = await axios.get(
          "http://localhost:5000/getAllCurrencies"
        );
        setcurrencyNames(responce.data);
      } catch (err) {
        console.error(err);
      }
    };
    getCurrencyNames();
  }, []);

  
  return (
    <div>
        <h1 className='lg:mx-32 text-5xl font-bold text-green-500'>Convert Your Currencies Today</h1>
        <p className='lg:mx-32 opacity-40 py-6'>Welcome to "Convert Your Currencies Today"! This application allows you
            to easily convert currencies based on the latest exchange rates. Whether
            you're planning a trip, managing your finances, or simply curious about
            the value of your money in different currencies, this tool is here to
            help.
        </p>

        <div className='mt-5 flex items-center justify-center flex-col'>
            <section className='w-full lg:w-1/2'>
             <form onSubmit={handleSubmit}>
                <div className='mb-4'>
                <label
                htmlFor="date"
                className="block mb-2 text-sm font-medium"
                >
                  Date
               </label>
                <input
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-green-500 dark:focus:border-green-500"
                    onChange={(e) => Setdate(e.target.value)}
                    type="date"
                    name="date"
                    id="date"
                    placeholder="date.."
                    required
                 />
                </div>

                <div className='mb-4'>
                <label
                htmlFor="sourceCurrency"
                className="block mb-2 text-sm font-medium"
                >
                Source Currency
                </label>
                <select
                 className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-green-500 dark:focus:border-green-500"
                 onChange={(e) => setsourceCurrency(e.target.value)}
                 name="sourceCurrency"
                 id="sourceCurrency" 
                 value={sourceCurrency} // Set the selected value
                >
                    <option value="">Select source currency</option>
                    {/* Default empty option */}
                    {Object.keys(currencyNames).map((currency) => (
                    <option className=" p-1" key={currency} value={currency}>
                    {currencyNames[currency]}
                    </option>
                    ))}
                </select>
                </div>

                 <div className='mb-4'>
                <label
                htmlFor="targetCurrency"
                className="block mb-2 text-sm font-medium"
                >
                Target Currency
                </label>
                <select
                 className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-green-500 dark:focus:border-green-500"
                 onChange={(e) => settargetCurrency(e.target.value)}
                 name="targetCurrency"
                 id="targetCurrency" 
                 value={targetCurrency} // Set the selected value
                >
                    <option value="">Select target currency</option>
                    {/* Default empty option */}
                    {Object.keys(currencyNames).map((currency) => (
                    <option className=" p-1" key={currency} value={currency}>
                    {currencyNames[currency]}
                    </option>
                    ))}
                </select>
                </div>


                
                <div className='mb-6'>
                <label
                htmlFor="amountInSourceCurrency"
                className="block mb-2 text-sm font-medium"
                >
                  Amount in source currency
               </label>
                <input
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-green-500 dark:focus:border-green-500"
                    onChange={(e) => setamountInSourceCurrency(e.target.value)}
                    type="number"
                    name="amountInSourceCurrency"
                    id="amountInSourceCurrency"
                    placeholder="Amount in source currency"
                    required
                 />
                </div>
                <button   className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md">
                Get the target Currency
                </button>
                
                
                </form>  
            </section>
        </div>
        {!loading ?(<section className='lg:mx-60  mt-5'>
          {amountInSourceCurrency} {currencyNames[sourceCurrency]} is equals to{" "} 
          <span className='text-green-500 font-bold'>{amountInTargetCurrency}</span>  in  {currencyNames[targetCurrency]}
        </section>
        ): null}

    </div>
  )
}

export default MainPage
