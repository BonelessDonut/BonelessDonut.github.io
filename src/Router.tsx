import React from 'react'
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom';
import Homepage from './Pages/Homepage';
import MainLayout from './Pages/MainLayout';
import ProjectPage from './Pages/ProjectPage';

function Router() {
  const router = createBrowserRouter(createRoutesFromElements(
      <Route path="/" element={<MainLayout/>}>
        <Route index element={<Homepage/>}/>
        <Route path="/everrootForest" element={
          <ProjectPage pageInfo={
            {
              title: "Everroot Forest",
              repoAddress: "https://github.com/BonelessDonut/Everroot-Forest-Project",
              id : "everrootForest",
            }
          }/>
        }/>
        <Route path="/brainstu" element={
          <ProjectPage pageInfo={
            {
              title: "Brain Stu Citation Generator",
              repoAddress: "",
              id : "brainstu",
              }
          }/>
        }/>
        <Route path="/riskless" element={
          <ProjectPage pageInfo={
            {
              title: "Riskless Investment Advisor", 
              repoAddress: "",
              id : "riskless",
            }
          }/>
        }/>
        <Route path="/about-me" element={
          <ProjectPage pageInfo={
            {
              title: "About Me",
              repoAddress: "",
              id: "about-me"
            }
          }/>
        }/>
        <Route path="/shell" element={
          <ProjectPage pageInfo={
            {
              title: "Suber Shell",
              repoAddress: "https://github.com/BonelessDonut/Suber-Linux-Shell",
              id: "shell"
            }
          }/>
        }/>
      </Route>
  ));

    return (
        <RouterProvider router={router}/>
  )
}

export default Router