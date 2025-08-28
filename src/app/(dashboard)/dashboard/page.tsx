import StatsCard from "@/components/StatsCard";
import DataTable from "@/components/DataTable";
import PeopleIcon from "@mui/icons-material/People";
import EmojiPeopleIcon from "@mui/icons-material/EmojiPeople";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function DashboardPage() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <StatsCard title="Total Users" value="1,234" icon={<PeopleIcon />} />
        <StatsCard title="Active Users" value="823" icon={<EmojiPeopleIcon />} />
        <StatsCard title="Total Orders" value="4,512" icon={<ShoppingCartIcon />} />
      </div>
      <h2 className="text-lg font-semibold mb-2">Users</h2>
      <DataTable />
    </>
  );
}
