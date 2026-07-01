Commands:


Run website: npm run dev
Run chrome only with visual automation of said process: npx playwright test --project=chromium --headed


Still need to do:
Open website of said TaskManager
Add filter option 
Do a bit more of Mocha/Chai (unit testing)


Issue:
Mocha/Chai on said project, logic lives inside the component, which makes it difficult to unit test.

Solution: A common QA approach is to move pure logic into utility functions.
