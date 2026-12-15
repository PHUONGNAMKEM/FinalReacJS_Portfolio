import { Outlet, ScrollRestoration } from "react-router-dom"
import AppHeader from "./components/layout/app.header"
import AppFooter from "./components/layout/app.footer"
import StarfieldBackground from "components/sky/StarfieldBackground"
import { useCurrentApp } from "components/context/app.context"

function Layout() {
  const { theme } = useCurrentApp();

  return (
    <div>
      <StarfieldBackground active={theme === "dark"} />
      <AppHeader />
      <div style={{ paddingTop: "70px" }}>
        <Outlet />
      </div>
      <AppFooter />
      <ScrollRestoration />
    </div>
  )
}

export default Layout
