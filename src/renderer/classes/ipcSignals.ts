import { setDeadlineType } from '../../main/types/setDeadlineType';
import { candidateLinkType } from '../components/AddLinksToTodo';
import { TabType } from '../contexts/AppContext';

export type todoHistory = {
  text: string;
  date: string;
};

export type saveTodoType = {
  name: string;
  desc: string;
  id: string;

  currentTopic: string;

  tabs: { name: string; id: string }[];

  deadline?: { from: string | null; to: string | null };

  images?: { name: string }[];

  links?: candidateLinkType[];
  linkedTo?: candidateLinkType[];

  hidden?: boolean;

  createdAt?: string;
  history?: todoHistory[];
};

class IpcSignals {
  saveData = async (data: saveTodoType, projectName = 'main') => {
    const result = await window.electron.ipcRenderer.saveData(
      data,
      projectName,
    );

    return result;
  };

  loadData = async (projectName = 'main') => {
    const data = await window.electron.ipcRenderer.loadData();

    return data[projectName];
  };

  deleteData = async (id: string, currentTab: string, projectName = 'main') => {
    const result = await window.electron.ipcRenderer.deleteData(
      id,
      currentTab,
      projectName,
    );
    return result[projectName];
  };

  moveTo = async (
    id: string,
    newTab: string,
    currentTab: string,
    projectName = 'main',
  ) => {
    const result = await window.electron.ipcRenderer.moveTo(
      id,
      newTab,
      currentTab,
      projectName,
    );
    return result[projectName];
  };

  addTab = async (tabName: string, projectName = 'main') => {
    const result = await window.electron.ipcRenderer.addTab(
      tabName,
      projectName,
    );

    return result[projectName];
  };

  deleteTabs = async (tabs: TabType[], projectName = 'main') => {
    const result = await window.electron.ipcRenderer.deleteTabs(
      tabs,
      projectName,
    );

    return result[projectName].tabs;
  };

  changeTabsOrder = async (tabs: TabType[], projectName = 'main') => {
    const result = await window.electron.ipcRenderer.changeTabsOrder(
      tabs,
      projectName,
    );

    return result[projectName].tabs;
  };

  changeTodo = async (todoToChange: saveTodoType, projectName = 'main') => {
    const result = await window.electron.ipcRenderer.changeTodo(
      todoToChange,
      projectName,
    );

    const findTopic = result[projectName].allTopics.find(
      (topic) => topic.name === todoToChange.currentTopic,
    );

    if (!findTopic) return [];

    return findTopic.todos;
  };

  fetchProjects = async () => {
    const data = await window.electron.ipcRenderer.fetchProjects();
    return data;
  };

  addProject = async (name: string) => {
    const result = await window.electron.ipcRenderer.addProject(name);
    return result;
  };

  deleteProject = async (name: string) => {
    const result = await window.electron.ipcRenderer.deleteProject(name);
    return result;
  };

  getWidgetSettings = async () => {
    const data = await window.electron.ipcRenderer.getWidgetSettings();
    return data;
  };

  setAutoStartWidget = async (state: boolean) => {
    await window.electron.ipcRenderer.setAutoStartWidget(state);
  };

  setImageWidget = async (state: boolean) => {
    await window.electron.ipcRenderer.setImageWidget(state);
  };

  setDeadLine = async (options: setDeadlineType, projectName = 'main') => {
    const data = await window.electron.ipcRenderer.setDeadLine(
      options,
      projectName,
    );

    return data;
  };

  findTodoByPattern = async (pattern: string) => {
    const data = await window.electron.ipcRenderer.findTodoByPattern(pattern);
    return data;
  };

  addLinkToTodo = async (
    id: string,
    topic: string,
    project: string,
    link: candidateLinkType,
  ) => {
    const data = await window.electron.ipcRenderer.addLinkToTodo(
      id,
      topic,
      project,
      link,
    );
    return data;
  };

  getTodoById = async (id: string, topic: string, project: string) => {
    const data = await window.electron.ipcRenderer.getTodoById(
      id,
      topic,
      project,
    );
    return data;
  };

  deleteLinkFromTodo = async (
    id: string,
    topic: string,
    project: string,
    linkId: string,
  ) => {
    const data = await window.electron.ipcRenderer.deleteLinkFromTodo(
      id,
      topic,
      project,
      linkId,
    );
    return data;
  };

  getStreakCounter = async (id: string) => {
    const data = await window.electron.ipcRenderer.getStreakCounter(id);

    return data;
  };

  setStreakCounter = async (id: string) => {
    const data = await window.electron.ipcRenderer.setStreakCounter(id);

    return data;
  };

  getStreaksIds = async () => {
    const data = await window.electron.ipcRenderer.getStreaksIds();

    return data;
  };

  addStreakHistory = async () => {
    const data = await window.electron.ipcRenderer.addStreakHistory();

    return data;
  };

  removeStreakHistory = async (id: string) => {
    const data = await window.electron.ipcRenderer.removeStreakHistory(id);

    return data;
  };

  removeSpecificStreakHistory = async (id: string, date: number) => {
    const data = await window.electron.ipcRenderer.removeSpecificStreakHistory(
      id,
      date,
    );

    return data;
  };

  setStreakName = async (id: string, name: string) => {
    const data = await window.electron.ipcRenderer.setStreakName(id, name);

    return data;
  };
}

export const ipcSignals = new IpcSignals();
