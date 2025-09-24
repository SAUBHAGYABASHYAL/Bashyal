# Documentation

This is a small project where I made a JavaScript library (`mylib.js`) that has some basic arithmetic operations (add, subtract, multiply, divide).
I also wrote tests using Mocha and Chai to check if everything works correctly.

---

## Github Link

[My Repository](https://github.com/your-username/your-repo-name)


---

## How to run??

1. Clone the repo from GitHub (or just unzip if it’s given as a zip).

   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   cd your-repo-name
   ```

2. Install the dependencies (I used `pnpm`, but you can also use `npm`):

   ```bash
   pnpm install
   # or
   npm install
   ```

3. Run the main program:

   ```bash
   pnpm start
   # or
   node main.js
   ```

4. Run the tests:

   ```bash
   pnpm test
   # or
   npm test
   ```
*Note*

Please use chai@4 instead of the latest version, because chai v6+ is ESM-only and does not work with CommonJS require.
Since this project is written in CommonJS, chai@4 is the compatible version.