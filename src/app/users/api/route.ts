export async function GET(request: Request, response: Response) {
    console.log('GET request route handler');
    const users = await fetch('https://jsonplaceholder.typicode.com/users')
        .then((response) => response.json());

    console.log(request);
    console.log(response);

    return Response.json(users);
}