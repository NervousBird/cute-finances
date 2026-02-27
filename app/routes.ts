import { type RouteConfig, index, route, prefix, layout } from "@react-router/dev/routes";

export default [
  index("routes/welcome.tsx"),

  ...prefix("home", [
    layout("./routes/home/home.tsx", [
    index("./routes/home/layout.tsx"),
      route("finances", "./routes/finances/finances.tsx"),
      route("summaries", "./routes/summaries/summaries.tsx"),
      route("user", "./routes/user/user.tsx"),
    ])
  ])

] satisfies RouteConfig;
