import { useSelector, useDispatch } from "react-redux";
import { toggleMenu } from "../redux/menuSlice";
import {
  DashboardOutlined,
  UserOutlined,
  DollarOutlined,
  BarChartOutlined,
  FileTextOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";

const menuItems = [
  { icon: <DashboardOutlined />, label: "Bảng điều khiển" },
  { icon: <UserOutlined />, label: "Tài khoản" },
  { icon: <DollarOutlined />, label: "Tài sản" },
  { icon: <BarChartOutlined />, label: "Thống kê" },
  { icon: <FileTextOutlined />, label: "Tài liệu" },
];

export default function Sidebar() {
  const isCollapsed = useSelector((state) => state.menu.isCollapsed);
  const dispatch = useDispatch();

  return (
    <div
      className={`h-screen bg-[#021233] text-white flex flex-col p-2 transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-52"
      }`}
    >
      <div className="flex-1">
        {menuItems.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-3 cursor-pointer hover:bg-blue-900 rounded-md"
          >
            {item.icon}
            {!isCollapsed && <span>{item.label}</span>}
          </div>
        ))}
      </div>
      <div
        onClick={() => dispatch(toggleMenu())}
        className="flex items-center gap-3 p-3 cursor-pointer hover:bg-blue-900 rounded-md"
      >
        {isCollapsed ? <RightOutlined /> : <LeftOutlined />}
        {!isCollapsed && <span>Thu gọn</span>}
      </div>
    </div>
  );
}
