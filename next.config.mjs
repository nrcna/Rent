const nextConfig = {
  redirects() {
    return [{ source: "/admin/login", destination: "/justrenttadmin", permanent: false }];
  },
  rewrites() {
    return [{ source: "/justrenttadmin", destination: "/admin/login" }];
  },
};

export default nextConfig;
