import { SearchBarForm,Footer } from "../components/GoogleHomePage";
import Menu from "../components/Menu";

const GoogleHomePage = () => {
    return (
    <>
        <Menu/>
        <SearchBarForm/>
        <Footer/>
    </>
    )
};

export {GoogleHomePage as default}