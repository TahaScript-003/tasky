import { ReactElement } from 'react';
import { Layout, Menu, theme } from 'antd';
import { PlusOutlined} from '@ant-design/icons';
import { Outlet } from 'react-router-dom';
import AddTask from '../components/task/AddTask';
import AddList from '../components/list/AddList';

const { Header, Content, Footer, Sider } = Layout;

type IMenuItem = {
  key: number
  icon: ReactElement
  label: string | ReactElement
  children?: any
}

const items: IMenuItem[] = [
  {
    key: 1,
    icon: <PlusOutlined />,
    label: 'Lists',
    children: []
  },

]

const MainLayout = () => {
  const {
    token: { borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout className='h-screen'>
      <Sider
        className='bg-zinc-800!'
        breakpoint="lg"
        collapsedWidth="0"
        onBreakpoint={(broken) => {
          console.log(broken);
        }}
        onCollapse={(collapsed, type) => {
          console.log(collapsed, type);
        }}
      >
        <div className="demo-logo-vertical" />
        <div className='p-5'>
          <AddTask/>
        </div>
        <Menu className='bg-inherit!' theme="dark" mode="inline" items={items} />
        <div className='p-5'>
          <AddList/>
        </div>
      </Sider>
      <Layout className='bg-zinc-800!'>
        <Header className='bg-zinc-800!' />
        <Content style={{ margin: '24px 16px 0' }}>
          <div
            style={{
              padding: 24,
              minHeight: 360,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </div>
        </Content>
        <Footer className='bg-zinc-800!' style={{ textAlign: 'center' }}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
      </Layout>
    </Layout>
  );
};

export default MainLayout;