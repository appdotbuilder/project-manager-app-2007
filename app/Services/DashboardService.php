<?php

namespace App\Services;

use App\Models\Project;
use App\Models\Task;
use App\Models\TimeLog;
use App\Models\Ticket;
use App\Models\User;

class DashboardService
{
    /**
     * Get client dashboard data.
     */
    public function getClientDashboard(User $user): array
    {
        $projects = Project::where('client_id', $user->id)
            ->with(['accountManager', 'projectManager'])
            ->withCount(['tasks', 'tickets'])
            ->latest()
            ->get();

        $tickets = Ticket::where('client_id', $user->id)
            ->with(['project', 'accountManager'])
            ->latest()
            ->take(5)
            ->get();

        $stats = [
            'total_projects' => $projects->count(),
            'active_projects' => $projects->where('status', 'in_progress')->count(),
            'completed_projects' => $projects->where('status', 'completed')->count(),
            'total_hours_allocated' => $projects->sum('allocated_hours'),
            'total_hours_spent' => $projects->sum('spent_hours'),
        ];

        return compact('projects', 'tickets', 'stats');
    }

    /**
     * Get account manager dashboard data.
     */
    public function getAccountManagerDashboard(User $user): array
    {
        $projects = Project::where('account_manager_id', $user->id)
            ->with(['client', 'projectManager'])
            ->withCount(['tasks', 'tickets'])
            ->latest()
            ->get();

        $tickets = Ticket::where('account_manager_id', $user->id)
            ->with(['client', 'project'])
            ->whereIn('status', ['open', 'in_progress'])
            ->latest()
            ->take(10)
            ->get();

        $clients = User::where('role', 'client')
            ->whereHas('clientProjects', function($query) use ($user) {
                $query->where('account_manager_id', $user->id);
            })
            ->withCount('clientProjects')
            ->get();

        $stats = [
            'total_projects' => $projects->count(),
            'active_tickets' => $tickets->count(),
            'total_clients' => $clients->count(),
            'total_budget' => $projects->sum('budget'),
        ];

        return compact('projects', 'tickets', 'clients', 'stats');
    }

    /**
     * Get project manager dashboard data.
     */
    public function getProjectManagerDashboard(User $user): array
    {
        $projects = Project::where('project_manager_id', $user->id)
            ->with(['client', 'accountManager'])
            ->withCount(['tasks'])
            ->latest()
            ->get();

        $tasks = Task::where('project_manager_id', $user->id)
            ->with(['project', 'talent'])
            ->whereIn('status', ['pending', 'assigned', 'in_progress'])
            ->latest()
            ->take(10)
            ->get();

        $talents = User::where('role', 'talent')
            ->withCount(['assignedTasks' => function($query) use ($user) {
                $query->whereHas('project', function($subQuery) use ($user) {
                    $subQuery->where('project_manager_id', $user->id);
                });
            }])
            ->get();

        $stats = [
            'total_projects' => $projects->count(),
            'active_tasks' => $tasks->count(),
            'available_talents' => $talents->count(),
            'total_allocated_hours' => $projects->sum('allocated_hours'),
            'total_spent_hours' => $projects->sum('spent_hours'),
        ];

        return compact('projects', 'tasks', 'talents', 'stats');
    }

    /**
     * Get finance manager dashboard data.
     */
    public function getFinanceManagerDashboard(User $user): array
    {
        $projects = Project::with(['client', 'accountManager', 'projectManager'])
            ->get();

        $monthlySpending = Project::selectRaw('DATE_FORMAT(created_at, "%Y-%m") as month, SUM(budget) as total_budget, SUM(spent_hours * 50) as estimated_cost')
            ->groupBy('month')
            ->orderBy('month', 'desc')
            ->take(12)
            ->get();

        $stats = [
            'total_projects' => $projects->count(),
            'total_budget' => $projects->sum('budget'),
            'active_projects' => $projects->where('status', 'in_progress')->count(),
            'completed_projects' => $projects->where('status', 'completed')->count(),
            'total_allocated_hours' => $projects->sum('allocated_hours'),
            'total_spent_hours' => $projects->sum('spent_hours'),
            'estimated_cost' => $projects->sum('spent_hours') * 50, // $50/hour estimate
        ];

        return compact('projects', 'monthlySpending', 'stats');
    }

    /**
     * Get talent dashboard data.
     */
    public function getTalentDashboard(User $user): array
    {
        $tasks = Task::where('talent_id', $user->id)
            ->with(['project', 'projectManager'])
            ->latest()
            ->get();

        $recentTimeLogs = TimeLog::where('talent_id', $user->id)
            ->with(['task.project'])
            ->latest()
            ->take(10)
            ->get();

        $stats = [
            'total_tasks' => $tasks->count(),
            'active_tasks' => $tasks->whereIn('status', ['assigned', 'in_progress'])->count(),
            'completed_tasks' => $tasks->where('status', 'completed')->count(),
            'total_hours_logged' => $recentTimeLogs->sum('hours'),
            'this_week_hours' => TimeLog::where('talent_id', $user->id)
                ->whereBetween('work_date', [now()->startOfWeek(), now()->endOfWeek()])
                ->sum('hours'),
        ];

        return compact('tasks', 'recentTimeLogs', 'stats');
    }
}