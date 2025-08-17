import MainNavigation from "../component/MainNavigation";
import { Outlet } from "react-router-dom";
import classes from "./Root.module.css"; // Assuming you have a CSS module for styles
export default function RootLayout() {
  return (
    <>
      <MainNavigation />
        <main className={classes.content}>
            <Outlet /> 
        </main>    
      
    </>
  );
}