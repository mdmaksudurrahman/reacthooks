import UseRefComponent from "./UseReff";
import Users from './components/Users';
import { MyProvider } from './context';

const App = () => {
    // const users = [
    //     { id: 1, name: 'Francis' },
    //     { id: 2, name: 'Steve' },
    //     { id: 3, name: 'Miles' }
    // ];

    return (
        <MyProvider>
            {/* <UseRefComponent /> */}
            {/* <Users users={users} /> */}
            <Users />
        </MyProvider>
    )
}

export default App;