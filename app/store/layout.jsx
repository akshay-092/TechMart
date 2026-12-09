import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "TechMart - Store Dashboard",
    description: "TechMart - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
