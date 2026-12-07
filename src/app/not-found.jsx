import NotFoundClient from "./NotFoundClient";

export const metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist or has been moved.",
};

export default function NotFound() {
  return <NotFoundClient />;
}
