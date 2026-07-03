import ThemeToggle from "./ThemeToggle";
function Header (){
    return(
    <div className="navbar shadow-sm bg-primary h-[10vh] pl-10 pt-7 flex justify-between">
        <a className="btn btn-ghost text-3xl text-white">Task Tracker</a>
        <ThemeToggle/>
    </div>
    )
}


export default Header;


