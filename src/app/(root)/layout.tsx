import Header from "@/components/ui/shared/Header";
import Navbar from "@/components/ui/shared/Navbar";

const RootLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <Header />
          <Navbar />
           {children} 
        </>
    );
};

export default RootLayout;