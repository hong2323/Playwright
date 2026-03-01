import {test, expect, request} from '@playwright/test';
import { get } from 'node:http';

test('API Testing', async ({ request }) => {
    // GET request
    const getResponse = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(getResponse.status()).toBe(200);
    const getData = await getResponse.json();
    expect(getData).toHaveProperty('id', 1);

    // POST request
    const postResponse = await request.post('https://jsonplaceholder.typicode.com/posts');
    expect(postResponse.status()).toBe(201);
    const postData = await postResponse.json();
    expect(postData).toHaveProperty('id', 101);

    // PUT request
    const putResponse = await request.put('https://jsonplaceholder.typicode.com/posts/1');
    expect(putResponse.status()).toBe(200);
    const putData = await putResponse.json();
    expect(putData).toHaveProperty('id', 1);

    // DELETE request
    const deleteResponse = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    expect(deleteResponse.status()).toBe(200);
    const deleteData = await deleteResponse.json();
    expect(deleteData).toEqual({});

});