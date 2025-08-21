import React from "react";
import { Block } from "./Block";
import "./index.scss";
import axios from "axios";

function App() {
  const [fromCurrency, setFromCurrency] = React.useState("RUB");
  const [toCurrency, setToCurrency] = React.useState("USD");
  const [fromPrice, setFromPrice] = React.useState(0);
  const [toPrice, setToPrice] = React.useState(0);
  const [rates, setRates] = React.useState();
  const [ratesValue, setRatesValue] = React.useState();
  const getRates = async () => {
    try {
      const res = await axios.get("https://www.cbr-xml-daily.ru/latest.js");
      if (res.data) {
        setRates(res.data.rates);
        if (rates) {
          setRatesValue(rates[fromCurrency]);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    getRates();
    // axios.get("https://www.cbr-xml-daily.ru/latest.js")
    //   .then((res) => {
    //     return res.data.json()
    //   })
    //   .then((json) => {
    //     setRates(json.rates);
    //   })
    //   .catch((err) => {
    //     console.warn(err);
    //     alert("Не удалось получить информацию");
    //   });
  }, []);

  // const onChangeFromPrice = (value) => {
  //   setFromPrice(value)
  //   const sum = value * rates[toCurrency]
  //   console.log(value)

  //   setToPrice(sum)
  //   console.log(toCurrency)
  // }

  const onChangeFromPrice = (value) => {
    setFromPrice(value);
    if (!rates) return; 

     const fromRate = fromCurrency === "RUB" ? 1 : rates[fromCurrency];
     const toRate = toCurrency === "RUB" ? 1 : rates[toCurrency];

     const result = (value / fromRate) * toRate;
    setToPrice(result);
  };



 
  return (
    <div className="App">
      <Block
        value={fromPrice}
        currency={fromCurrency}
        onChangeCurrency={setFromCurrency}
        onChangeValue={onChangeFromPrice}
      />
      <Block
        disabled={true}
        value={toPrice}
        currency={toCurrency}
        onChangeCurrency={setToCurrency}
      />
    </div>
  );
}
export default App;
