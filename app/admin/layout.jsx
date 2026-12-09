import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "TechMart - Admin Dashboard",
    description: "TechMart - Admin Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
