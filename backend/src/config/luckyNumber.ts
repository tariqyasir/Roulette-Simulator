const getRandomCount = () => {
  const randomCountNumber = Math.floor(Math.random() * 5 + 1);
  return randomCountNumber;
}

const getRandomUniqueNumbers = (count: number, min: number, max: number):Array<number> => {
  const uniqueNumbers = new Set<number>();
  while (uniqueNumbers.size < count) {
    const randomNumber = Math.floor(Math.random() * (max - min + 1) + min);
    uniqueNumbers.add(randomNumber);
  }

  return Array.from(uniqueNumbers).sort((a, b) => a - b);
}

const getRandomLuckyNumbers = (uniqueRandomNumbersArray: Array<number>) => {
  const luckyNumbers:Array<{number: number, multiple: number}> = [];

  uniqueRandomNumbersArray.forEach((luckyNumber) => {
    const luckyMulti = Math.floor(Math.random() * 4 + 1) * 50;
    luckyNumbers.push({
      number: luckyNumber,
      multiple: luckyMulti
    })
  })
  return luckyNumbers;
}

const minNumber = 1;
const maxNumber = 36;

const getLuckyNumbersArray = () => {
  const numberOfRandomNumbers = getRandomCount();
  const uniqueRandomNumbersArray: Array<number> = getRandomUniqueNumbers(numberOfRandomNumbers, minNumber, maxNumber);
  return getRandomLuckyNumbers(uniqueRandomNumbersArray);
}

export default getLuckyNumbersArray;