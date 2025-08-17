<?php

namespace App\Http\Controllers;

use App\Services\DashboardService;
use Inertia\Inertia;

class ProjectManagementController extends Controller
{
    /**
     * Display the main dashboard based on user role.
     */
    public function index()
    {
        $user = auth()->user();
        $dashboardService = new DashboardService();
        
        switch ($user->role) {
            case 'client':
                $data = $dashboardService->getClientDashboard($user);
                return Inertia::render('dashboards/client', $data);
                
            case 'account_manager':
                $data = $dashboardService->getAccountManagerDashboard($user);
                return Inertia::render('dashboards/account-manager', $data);
                
            case 'project_manager':
                $data = $dashboardService->getProjectManagerDashboard($user);
                return Inertia::render('dashboards/project-manager', $data);
                
            case 'finance_manager':
                $data = $dashboardService->getFinanceManagerDashboard($user);
                return Inertia::render('dashboards/finance-manager', $data);
                
            case 'talent':
                $data = $dashboardService->getTalentDashboard($user);
                return Inertia::render('dashboards/talent', $data);
                
            default:
                return Inertia::render('dashboard');
        }
    }
}