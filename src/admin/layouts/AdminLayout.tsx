import { Outlet, Link } from "react-router"

export const AdminLayout = () => {
  return (
    <div className="bg-cyan-400">
        <ul>
            <li>
                <Link to="/">Inicio</Link>
            </li>
        </ul>

        <section className="mt-10">
            <Outlet />
        </section>
    </div>
  )
}
