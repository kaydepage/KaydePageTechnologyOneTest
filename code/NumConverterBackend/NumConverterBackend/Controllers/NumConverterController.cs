using System.Diagnostics;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;

namespace NumConverterBackend.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class NumConverterController : ControllerBase
    {
        private readonly ILogger<NumConverterController> _logger;

        public NumConverterController(ILogger<NumConverterController> logger)
        {
            _logger = logger;
        }

        private readonly string[] ones = {
            "Zero", "One", "Two", "Three", "Four", "Five",
            "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen",
            "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"
        };

        private readonly string[] tens = {
            "Zero", "Ten", "Twenty", "Thirty", "Forty",
            "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
        };

        [HttpGet(Name = "GetNumConversion")]
        public string Get(float number)
        {
            string outputText = "";

            if (number < 0)
            {
                outputText += "Negative ";
                number = -number;
            }

            number = (float)Math.Round(number, 2, MidpointRounding.AwayFromZero);

            int wholeNumber = (int)Math.Floor(number);
            int decimalInt = (int)Math.Round((number - wholeNumber) * 100, 0, MidpointRounding.AwayFromZero);


            bool hasDollars = wholeNumber > 0;
            bool hasCents = decimalInt > 0;

            if (hasDollars)
            {
                outputText += ConvertRecursive(wholeNumber) + " Dollars";
            }

            if (hasCents)
            {
                if (hasDollars)
                {
                    outputText += " and ";
                }
                outputText += ConvertRecursive(decimalInt) + " Cents";
            }

            if (!hasDollars && !hasCents)
            {
                outputText = "Zero Dollars";
            }

            return Regex.Replace(outputText, @" +", " ").Trim();
        }

        private string ConvertRecursive(int number)

        {   
            if (number == 0) return "";

            if (number < 20) return ones[number];

            if (number < 100) return tens[(number / 10)] + " " + ConvertRecursive(number % 10); 

            if (number < 1000) return ones[(number / 100)] + " Hundred " + ConvertRecursive(number % 100);

            if (number < 1000000) return ConvertRecursive(number / 1000) + " Thousand " + ConvertRecursive(number % 1000);

            if (number < 1000000000) return ConvertRecursive(number / 1000000) + " Million " + ConvertRecursive(number % 1000000);

            return ConvertRecursive(number / 1000000000) + " Billion " + ConvertRecursive(number % 1000000000);


        }
    }
}

