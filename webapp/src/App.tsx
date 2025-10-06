import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserListPage } from './components/UserListPage';
import { UserDetailPage } from './components/UserDetailPage';
import { Layout } from './components/Layout';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<UserListPage />} />
          <Route path="/users/:id" element={<UserDetailPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
