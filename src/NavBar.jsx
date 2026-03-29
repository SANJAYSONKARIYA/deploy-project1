import {Link} from 'react-router';

export default function NavBar() {
    return (
        <>
            {/* <h1>This is my home page!</h1> */}
            <Link to='/'><h1>Home</h1></Link>
            <Link to='/about'><h1>About</h1></Link>
            <Link to='/contact'><h1>Contact</h1></Link>
        </>
    )
}