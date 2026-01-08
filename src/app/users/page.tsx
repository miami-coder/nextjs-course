const UsersPage = async () => {
    const users = await fetch('https://jsonplaceholder.typicode.com/users', {next: {revalidate: 5}})
        .then((response) => response.json());
    return (
        <div>
            {
                users.map((user: {id: number, name: string}) => (<div key={user.id}>
                    {user.name}
                </div>))
            }
        </div>
    );
};

export default UsersPage;