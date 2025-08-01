import { useEffect, useState } from 'react'

import axios from 'axios';

import './App.css'

function App() {
  const[amount,setAmount] = useState(1)
  const[fromCurrency,setFromCurrency]= useState('USD')
  const[toCurrency,setToCurrency] = useState('INR')
  const[convertamount,setConvertAmount] = useState(null);
  const[exchangeRate,setExchangeRate] = useState(null)
  useEffect(()=>{
    const getexchangerate = async ()=>{
      if (!fromCurrency || !toCurrency) return;
      try{
            let url =(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`)
            const res = await axios.get(url)
            setExchangeRate(res.data.rates[toCurrency])
      }
      catch(e){
        console.log("error fetching exchange rate:",e.message)
      }
    }
    getexchangerate()
  },[fromCurrency,toCurrency])
  useEffect(()=>{
       if(exchangeRate!== null){
        setConvertAmount((amount*exchangeRate).toFixed(2))
       }

  },[amount,exchangeRate])

  const handleAmount = (e)=>{
    const value = parseFloat(e.target.value)
    setAmount(isNaN(value)?0:value)

  }
  const handlefromcur = (e)=>{
    setFromCurrency(e.target.value)
  }
  const handletocur = (e)=>{
    setToCurrency(e.target.value)
  }
  return (
    <>
    <div className='container'>
      <div className='box'></div>
        <div className='data1'>
      <h1>Currency Converter</h1>
    
      <div className='input-con'>
        <label >Amount:</label>
        <input value={amount} type="number"  onChange={handleAmount}/>
      </div>
      <div className='current-con'>

        <label className='fromCurrency'>From Currency</label>
        <select  value={fromCurrency} onChange={handlefromcur} >
  <option value="USD">United States</option>
  <option value="AED">United Arab Emirates</option>
  <option value="AFN">Afghanistan</option>
  <option value="ALL">Albania</option>
  <option value="AMD">Armenia</option>
  <option value="ANG">Netherlands Antilles</option>
  <option value="AOA">Angola</option>
  <option value="ARS">Argentina</option>
  <option value="AUD">Australia</option>
  <option value="AWG">Aruba</option>
  <option value="AZN">Azerbaijan</option>
  <option value="BAM">Bosnia and Herzegovina</option>
  <option value="BBD">Barbados</option>
  <option value="BDT">Bangladesh</option>
  <option value="BGN">Bulgaria</option>
  <option value="BHD">Bahrain</option>
  <option value="BIF">Burundi</option>
  <option value="BMD">Bermuda</option>
  <option value="BND">Brunei</option>
  <option value="BOB">Bolivia</option>
  <option value="BRL">Brazil</option>
  <option value="BSD">Bahamas</option>
  <option value="BTN">Bhutan</option>
  <option value="BWP">Botswana</option>
  <option value="BYN">Belarus</option>
  <option value="BZD">Belize</option>
  <option value="CAD">Canada</option>
  <option value="CDF">Democratic Republic of the Congo</option>
  <option value="CHF">Switzerland</option>
  <option value="CLP">Chile</option>
  <option value="CNY">China</option>
  <option value="COP">Colombia</option>
  <option value="CRC">Costa Rica</option>
  <option value="CUP">Cuba</option>
  <option value="CVE">Cape Verde</option>
  <option value="CZK">Czech Republic</option>
  <option value="DJF">Djibouti</option>
  <option value="DKK">Denmark</option>
  <option value="DOP">Dominican Republic</option>
  <option value="DZD">Algeria</option>
  <option value="EGP">Egypt</option>
  <option value="ERN">Eritrea</option>
  <option value="ETB">Ethiopia</option>
  <option value="EUR">European Union</option>
  <option value="FJD">Fiji</option>
  <option value="FKP">Falkland Islands</option>
  <option value="FOK">Faroe Islands</option>
  <option value="GBP">United Kingdom</option>
  <option value="GEL">Georgia</option>
  <option value="GGP">Guernsey</option>
  <option value="GHS">Ghana</option>
  <option value="GIP">Gibraltar</option>
  <option value="GMD">Gambia</option>
  <option value="GNF">Guinea</option>
  <option value="GTQ">Guatemala</option>
  <option value="GYD">Guyana</option>
  <option value="HKD">Hong Kong</option>
  <option value="HNL">Honduras</option>
  <option value="HRK">Croatia</option>
  <option value="HTG">Haiti</option>
  <option value="HUF">Hungary</option>
  <option value="IDR">Indonesia</option>
  <option value="ILS">Israel</option>
  <option value="IMP">Isle of Man</option>
  <option value="INR">India</option>
  <option value="IQD">Iraq</option>
  <option value="IRR">Iran</option>
  <option value="ISK">Iceland</option>
  <option value="JEP">Jersey</option>
  <option value="JMD">Jamaica</option>
  <option value="JOD">Jordan</option>
  <option value="JPY">Japan</option>
  <option value="KES">Kenya</option>
  <option value="KGS">Kyrgyzstan</option>
  <option value="KHR">Cambodia</option>
  <option value="KID">Kiribati</option>
  <option value="KMF">Comoros</option>
  <option value="KRW">South Korea</option>
  <option value="KWD">Kuwait</option>
  <option value="KYD">Cayman Islands</option>
  <option value="KZT">Kazakhstan</option>
  <option value="LAK">Laos</option>
  <option value="LBP">Lebanon</option>
  <option value="LKR">Sri Lanka</option>
  <option value="LRD">Liberia</option>
  <option value="LSL">Lesotho</option>
  <option value="LYD">Libya</option>
  <option value="MAD">Morocco</option>
  <option value="MDL">Moldova</option>
  <option value="MGA">Madagascar</option>
  <option value="MKD">North Macedonia</option>
  <option value="MMK">Myanmar</option>
  <option value="MNT">Mongolia</option>
  <option value="MOP">Macau</option>
  <option value="MRU">Mauritania</option>
  <option value="MUR">Mauritius</option>
  <option value="MVR">Maldives</option>
  <option value="MWK">Malawi</option>
  <option value="MXN">Mexico</option>
  <option value="MYR">Malaysia</option>
  <option value="MZN">Mozambique</option>
  <option value="NAD">Namibia</option>
  <option value="NGN">Nigeria</option>
  <option value="NIO">Nicaragua</option>
  <option value="NOK">Norway</option>
  <option value="NPR">Nepal</option>
  <option value="NZD">New Zealand</option>
  <option value="OMR">Oman</option>
  <option value="PAB">Panama</option>
  <option value="PEN">Peru</option>
  <option value="PGK">Papua New Guinea</option>
  <option value="PHP">Philippines</option>
  <option value="PKR">Pakistan</option>
  <option value="PLN">Poland</option>
  <option value="PYG">Paraguay</option>
  <option value="QAR">Qatar</option>
  <option value="RON">Romania</option>
  <option value="RSD">Serbia</option>
  <option value="RUB">Russia</option>
  <option value="RWF">Rwanda</option>
  <option value="SAR">Saudi Arabia</option>
  <option value="SBD">Solomon Islands</option>
  <option value="SCR">Seychelles</option>
  <option value="SDG">Sudan</option>
  <option value="SEK">Sweden</option>
  <option value="SGD">Singapore</option>
  <option value="SHP">Saint Helena</option>
  <option value="SLE">Sierra Leone</option>
  <option value="SLL">Sierra Leone (Old)</option>
  <option value="SOS">Somalia</option>
  <option value="SRD">Suriname</option>
  <option value="SSP">South Sudan</option>
  <option value="STN">São Tomé and Príncipe</option>
  <option value="SYP">Syria</option>
  <option value="SZL">Eswatini</option>
  <option value="THB">Thailand</option>
  <option value="TJS">Tajikistan</option>
  <option value="TMT">Turkmenistan</option>
  <option value="TND">Tunisia</option>
  <option value="TOP">Tonga</option>
  <option value="TRY">Turkey</option>
  <option value="TTD">Trinidad and Tobago</option>
  <option value="TVD">Tuvalu</option>
  <option value="TWD">Taiwan</option>
  <option value="TZS">Tanzania</option>
  <option value="UAH">Ukraine</option>
  <option value="UGX">Uganda</option>
  <option value="UYU">Uruguay</option>
  <option value="UZS">Uzbekistan</option>
  <option value="VES">Venezuela</option>
  <option value="VND">Vietnam</option>
  <option value="VUV">Vanuatu</option>
  <option value="WST">Samoa</option>
  <option value="XAF">Central Africa</option>
  <option value="XCD">East Caribbean</option>
  <option value="XCG">Crypto Gold (Placeholder)</option>
  <option value="XDR">IMF Special Drawing Rights</option>
  <option value="XOF">West Africa</option>
  <option value="XPF">French Pacific</option>
  <option value="YER">Yemen</option>
  <option value="ZAR">South Africa</option>
  <option value="ZMW">Zambia</option>
  <option value="ZWL">Zimbabwe</option>
</select>

      
      </div>
       <div className='current-con'>

        <label htmlFor="toCurrency">TO Currency</label>
        <select value={toCurrency} onChange={handletocur}>
  <option value="USD">United States</option>
  <option value="AED">United Arab Emirates</option>
  <option value="AFN">Afghanistan</option>
  <option value="ALL">Albania</option>
  <option value="AMD">Armenia</option>
  <option value="ANG">Netherlands Antilles</option>
  <option value="AOA">Angola</option>
  <option value="ARS">Argentina</option>
  <option value="AUD">Australia</option>
  <option value="AWG">Aruba</option>
  <option value="AZN">Azerbaijan</option>
  <option value="BAM">Bosnia and Herzegovina</option>
  <option value="BBD">Barbados</option>
  <option value="BDT">Bangladesh</option>
  <option value="BGN">Bulgaria</option>
  <option value="BHD">Bahrain</option>
  <option value="BIF">Burundi</option>
  <option value="BMD">Bermuda</option>
  <option value="BND">Brunei</option>
  <option value="BOB">Bolivia</option>
  <option value="BRL">Brazil</option>
  <option value="BSD">Bahamas</option>
  <option value="BTN">Bhutan</option>
  <option value="BWP">Botswana</option>
  <option value="BYN">Belarus</option>
  <option value="BZD">Belize</option>
  <option value="CAD">Canada</option>
  <option value="CDF">Democratic Republic of the Congo</option>
  <option value="CHF">Switzerland</option>
  <option value="CLP">Chile</option>
  <option value="CNY">China</option>
  <option value="COP">Colombia</option>
  <option value="CRC">Costa Rica</option>
  <option value="CUP">Cuba</option>
  <option value="CVE">Cape Verde</option>
  <option value="CZK">Czech Republic</option>
  <option value="DJF">Djibouti</option>
  <option value="DKK">Denmark</option>
  <option value="DOP">Dominican Republic</option>
  <option value="DZD">Algeria</option>
  <option value="EGP">Egypt</option>
  <option value="ERN">Eritrea</option>
  <option value="ETB">Ethiopia</option>
  <option value="EUR">European Union</option>
  <option value="FJD">Fiji</option>
  <option value="FKP">Falkland Islands</option>
  <option value="FOK">Faroe Islands</option>
  <option value="GBP">United Kingdom</option>
  <option value="GEL">Georgia</option>
  <option value="GGP">Guernsey</option>
  <option value="GHS">Ghana</option>
  <option value="GIP">Gibraltar</option>
  <option value="GMD">Gambia</option>
  <option value="GNF">Guinea</option>
  <option value="GTQ">Guatemala</option>
  <option value="GYD">Guyana</option>
  <option value="HKD">Hong Kong</option>
  <option value="HNL">Honduras</option>
  <option value="HRK">Croatia</option>
  <option value="HTG">Haiti</option>
  <option value="HUF">Hungary</option>
  <option value="IDR">Indonesia</option>
  <option value="ILS">Israel</option>
  <option value="IMP">Isle of Man</option>
  <option value="INR">India</option>
  <option value="IQD">Iraq</option>
  <option value="IRR">Iran</option>
  <option value="ISK">Iceland</option>
  <option value="JEP">Jersey</option>
  <option value="JMD">Jamaica</option>
  <option value="JOD">Jordan</option>
  <option value="JPY">Japan</option>
  <option value="KES">Kenya</option>
  <option value="KGS">Kyrgyzstan</option>
  <option value="KHR">Cambodia</option>
  <option value="KID">Kiribati</option>
  <option value="KMF">Comoros</option>
  <option value="KRW">South Korea</option>
  <option value="KWD">Kuwait</option>
  <option value="KYD">Cayman Islands</option>
  <option value="KZT">Kazakhstan</option>
  <option value="LAK">Laos</option>
  <option value="LBP">Lebanon</option>
  <option value="LKR">Sri Lanka</option>
  <option value="LRD">Liberia</option>
  <option value="LSL">Lesotho</option>
  <option value="LYD">Libya</option>
  <option value="MAD">Morocco</option>
  <option value="MDL">Moldova</option>
  <option value="MGA">Madagascar</option>
  <option value="MKD">North Macedonia</option>
  <option value="MMK">Myanmar</option>
  <option value="MNT">Mongolia</option>
  <option value="MOP">Macau</option>
  <option value="MRU">Mauritania</option>
  <option value="MUR">Mauritius</option>
  <option value="MVR">Maldives</option>
  <option value="MWK">Malawi</option>
  <option value="MXN">Mexico</option>
  <option value="MYR">Malaysia</option>
  <option value="MZN">Mozambique</option>
  <option value="NAD">Namibia</option>
  <option value="NGN">Nigeria</option>
  <option value="NIO">Nicaragua</option>
  <option value="NOK">Norway</option>
  <option value="NPR">Nepal</option>
  <option value="NZD">New Zealand</option>
  <option value="OMR">Oman</option>
  <option value="PAB">Panama</option>
  <option value="PEN">Peru</option>
  <option value="PGK">Papua New Guinea</option>
  <option value="PHP">Philippines</option>
  <option value="PKR">Pakistan</option>
  <option value="PLN">Poland</option>
  <option value="PYG">Paraguay</option>
  <option value="QAR">Qatar</option>
  <option value="RON">Romania</option>
  <option value="RSD">Serbia</option>
  <option value="RUB">Russia</option>
  <option value="RWF">Rwanda</option>
  <option value="SAR">Saudi Arabia</option>
  <option value="SBD">Solomon Islands</option>
  <option value="SCR">Seychelles</option>
  <option value="SDG">Sudan</option>
  <option value="SEK">Sweden</option>
  <option value="SGD">Singapore</option>
  <option value="SHP">Saint Helena</option>
  <option value="SLE">Sierra Leone</option>
  <option value="SLL">Sierra Leone (Old)</option>
  <option value="SOS">Somalia</option>
  <option value="SRD">Suriname</option>
  <option value="SSP">South Sudan</option>
  <option value="STN">São Tomé and Príncipe</option>
  <option value="SYP">Syria</option>
  <option value="SZL">Eswatini</option>
  <option value="THB">Thailand</option>
  <option value="TJS">Tajikistan</option>
  <option value="TMT">Turkmenistan</option>
  <option value="TND">Tunisia</option>
  <option value="TOP">Tonga</option>
  <option value="TRY">Turkey</option>
  <option value="TTD">Trinidad and Tobago</option>
  <option value="TVD">Tuvalu</option>
  <option value="TWD">Taiwan</option>
  <option value="TZS">Tanzania</option>
  <option value="UAH">Ukraine</option>
  <option value="UGX">Uganda</option>
  <option value="UYU">Uruguay</option>
  <option value="UZS">Uzbekistan</option>
  <option value="VES">Venezuela</option>
  <option value="VND">Vietnam</option>
  <option value="VUV">Vanuatu</option>
  <option value="WST">Samoa</option>
  <option value="XAF">Central Africa</option>
  <option value="XCD">East Caribbean</option>
  <option value="XCG">Crypto Gold (Placeholder)</option>
  <option value="XDR">IMF Special Drawing Rights</option>
  <option value="XOF">West Africa</option>
  <option value="XPF">French Pacific</option>
  <option value="YER">Yemen</option>
  <option value="ZAR">South Africa</option>
  <option value="ZMW">Zambia</option>
  <option value="ZWL">Zimbabwe</option>
</select>

      
      </div>
      <div className='result'>
        <p>{amount} {fromCurrency} IS EQUAL TO {convertamount} {toCurrency} </p>
      </div>

    </div>
    </div>
      
    </>
  )
}

export default App
