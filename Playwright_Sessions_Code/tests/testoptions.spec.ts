
import { test } from '@playwright/test';

test.skip('title test', async ({ }) => {
    console.log('title test');
});

test.only('url test', async ({ }) => {
    console.log('url test');
});

test('payment test', async ({ }) => {
    test.fixme(); //known issue, will fix it later
    console.log('payment test');
});

test('search test', async ({ }) => {
    test.fail(); //this test is expected to fail - known bug...
    console.log('search test');
});

test('cart test', async ({ }) => {
    console.log('cart test');
});


//test groups: test suites ---> multiple test cases 
test.describe('Login related test cases', () => {

    test('login test', async ({ }) => {
        console.log('title test');
    });

    test('login forgot pwd test', async ({ }) => {
        console.log('login forgot pwd test');
    });

});

test.describe('search related test cases', () => {

    test('search product test', async ({ }) => {
        console.log('title test');
    });

    test('search default test', async ({ }) => {
        console.log('login forgot pwd test');
    });

});

//parallel mode
//AAA
//isolation mode
//no dependency 
//independent 

//CRUD: 
//test case 1:
//create a user, id=123
//get the user, id=123
//delete the ueser, id=123
//get the user, id=123

//test case 2:
//create a user, id=123
//get the user, id=123
//update the ueser, id=123
//get the user, id=123


