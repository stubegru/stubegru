import AdminToolsController from "./admin_tools_controller.js";
import AdminToolsService from "./admin_tools_service.js";
import AdminToolsView from "./admin_tools_view.js";
class AdminToolsModule {
    static state = {};
    static service;
    static controller;
    static view;
    static async init() {
        AdminToolsModule.service = new AdminToolsService();
        AdminToolsModule.controller = new AdminToolsController();
        AdminToolsModule.view = new AdminToolsView();
        await AdminToolsModule.view.init();
        await AdminToolsModule.controller.init();
    }
}
export default AdminToolsModule;
AdminToolsModule.init();
