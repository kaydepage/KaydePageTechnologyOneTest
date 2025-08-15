using Xunit;
using NumConverterBackend.Controllers;
using Microsoft.Extensions.Logging.Abstractions;

namespace NumConverterBackend.Tests
{
    public class NumConverterControllerTests
    {
        private readonly NumConverterController _controller;

        public NumConverterControllerTests()
        {
            var logger = new NullLogger<NumConverterController>();
            _controller = new NumConverterController(logger);
        }

        [Theory]
        [InlineData(0f, "Zero Dollars")]
        [InlineData(123.45f, "One Hundred Twenty Three Dollars and Forty Five Cents")]
        [InlineData(0.75f, "Seventy Five Cents")]
        [InlineData(1000f, "One Thousand Dollars")]
        [InlineData(-56.78f, "Negative Fifty Six Dollars and Seventy Eight Cents")]
        [InlineData(1000000f, "One Million Dollars")]
        [InlineData(19.99f, "Nineteen Dollars and Ninety Nine Cents")]
        [InlineData(20f, "Twenty Dollars")]
        [InlineData(105f, "One Hundred Five Dollars")]
        [InlineData(.999f, "One Dollars")]
        public void Get_ReturnsCorrectText(float number, string expected)
        {
            // Act
            var result = _controller.Get(number);

            // Assert
            Assert.Equal(expected, result);
        }
    }
}
