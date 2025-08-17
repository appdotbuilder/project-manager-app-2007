<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Project;
use App\Models\Task;
use App\Models\TimeLog;
use App\Models\Ticket;
use App\Models\Message;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class ProjectManagementSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create demo users for each role
        $client = User::create([
            'name' => 'John Client',
            'email' => 'client@demo.com',
            'password' => Hash::make('password'),
            'role' => 'client',
        ]);

        $accountManager = User::create([
            'name' => 'Sarah Account Manager',
            'email' => 'account@demo.com',
            'password' => Hash::make('password'),
            'role' => 'account_manager',
        ]);

        $projectManager = User::create([
            'name' => 'Mike Project Manager',
            'email' => 'project@demo.com',
            'password' => Hash::make('password'),
            'role' => 'project_manager',
        ]);

        $financeManager = User::create([
            'name' => 'Emma Finance Manager',
            'email' => 'finance@demo.com',
            'password' => Hash::make('password'),
            'role' => 'finance_manager',
        ]);

        $talent = User::create([
            'name' => 'Alex Talent',
            'email' => 'talent@demo.com',
            'password' => Hash::make('password'),
            'role' => 'talent',
        ]);

        // Create additional users for more realistic data
        $clients = User::factory()->count(3)->create(['role' => 'client']);
        $talents = User::factory()->count(4)->create(['role' => 'talent']);

        // Create demo projects
        $project1 = Project::create([
            'name' => 'E-commerce Website Redesign',
            'description' => 'Complete redesign of the company e-commerce platform with modern UI/UX and improved performance.',
            'client_id' => $client->id,
            'account_manager_id' => $accountManager->id,
            'project_manager_id' => $projectManager->id,
            'status' => 'in_progress',
            'allocated_hours' => 120,
            'spent_hours' => 45.5,
            'budget' => 15000,
            'start_date' => now()->subWeeks(4),
            'end_date' => now()->addWeeks(6),
        ]);

        $project2 = Project::create([
            'name' => 'Mobile App Development',
            'description' => 'Development of a cross-platform mobile application for customer engagement.',
            'client_id' => $clients[0]->id,
            'account_manager_id' => $accountManager->id,
            'project_manager_id' => $projectManager->id,
            'status' => 'pending',
            'allocated_hours' => 200,
            'spent_hours' => 0,
            'budget' => 25000,
            'start_date' => now()->addWeek(),
            'end_date' => now()->addWeeks(12),
        ]);

        $project3 = Project::create([
            'name' => 'API Integration Project',
            'description' => 'Integration of third-party APIs for payment processing and inventory management.',
            'client_id' => $clients[1]->id,
            'account_manager_id' => $accountManager->id,
            'project_manager_id' => $projectManager->id,
            'status' => 'completed',
            'allocated_hours' => 80,
            'spent_hours' => 75,
            'budget' => 8000,
            'start_date' => now()->subWeeks(8),
            'end_date' => now()->subWeek(),
        ]);

        // Create tasks for projects
        $task1 = Task::create([
            'project_id' => $project1->id,
            'name' => 'Frontend UI Components',
            'description' => 'Develop reusable React components for the new design system.',
            'project_manager_id' => $projectManager->id,
            'talent_id' => $talent->id,
            'status' => 'in_progress',
            'allocated_hours' => 40,
            'spent_hours' => 25.5,
            'due_date' => now()->addWeeks(2),
        ]);

        $task2 = Task::create([
            'project_id' => $project1->id,
            'name' => 'Database Schema Updates',
            'description' => 'Update database schema to support new product catalog structure.',
            'project_manager_id' => $projectManager->id,
            'talent_id' => $talents[0]->id,
            'status' => 'completed',
            'allocated_hours' => 20,
            'spent_hours' => 20,
            'due_date' => now()->subWeek(),
        ]);

        $task3 = Task::create([
            'project_id' => $project1->id,
            'name' => 'Payment Gateway Integration',
            'description' => 'Integrate new payment gateway with enhanced security features.',
            'project_manager_id' => $projectManager->id,
            'talent_id' => $talents[1]->id,
            'status' => 'assigned',
            'allocated_hours' => 30,
            'spent_hours' => 0,
            'due_date' => now()->addWeeks(3),
        ]);

        // Create time logs
        TimeLog::create([
            'task_id' => $task1->id,
            'talent_id' => $talent->id,
            'hours' => 8.5,
            'description' => 'Implemented header and navigation components',
            'work_date' => now()->subDays(3),
        ]);

        TimeLog::create([
            'task_id' => $task1->id,
            'talent_id' => $talent->id,
            'hours' => 7.0,
            'description' => 'Created product card and listing components',
            'work_date' => now()->subDays(2),
        ]);

        TimeLog::create([
            'task_id' => $task1->id,
            'talent_id' => $talent->id,
            'hours' => 6.0,
            'description' => 'Implemented responsive design for mobile devices',
            'work_date' => now()->subDay(),
        ]);

        TimeLog::create([
            'task_id' => $task1->id,
            'talent_id' => $talent->id,
            'hours' => 4.0,
            'description' => 'Bug fixes and component optimization',
            'work_date' => now(),
        ]);

        TimeLog::create([
            'task_id' => $task2->id,
            'talent_id' => $talents[0]->id,
            'hours' => 12.0,
            'description' => 'Created migration files and updated models',
            'work_date' => now()->subWeeks(2),
        ]);

        TimeLog::create([
            'task_id' => $task2->id,
            'talent_id' => $talents[0]->id,
            'hours' => 8.0,
            'description' => 'Data migration and testing',
            'work_date' => now()->subWeeks(1),
        ]);

        // Create tickets
        $ticket1 = Ticket::create([
            'project_id' => $project1->id,
            'subject' => 'Request for Color Scheme Changes',
            'description' => 'The current blue theme doesn\'t match our brand guidelines. Could we explore a warmer color palette?',
            'client_id' => $client->id,
            'account_manager_id' => $accountManager->id,
            'status' => 'open',
            'priority' => 'medium',
        ]);

        $ticket2 = Ticket::create([
            'project_id' => $project1->id,
            'subject' => 'Mobile Responsiveness Issues',
            'description' => 'The checkout page is not displaying properly on mobile devices. The buttons are cut off.',
            'client_id' => $client->id,
            'account_manager_id' => $accountManager->id,
            'status' => 'in_progress',
            'priority' => 'high',
        ]);

        // Create some messages
        Message::create([
            'sender_id' => $client->id,
            'recipient_id' => $accountManager->id,
            'messageable_type' => Project::class,
            'messageable_id' => $project1->id,
            'content' => 'Hi Sarah, I wanted to check on the progress of the website redesign. How are we tracking against the timeline?',
            'is_read' => true,
        ]);

        Message::create([
            'sender_id' => $accountManager->id,
            'recipient_id' => $client->id,
            'messageable_type' => Project::class,
            'messageable_id' => $project1->id,
            'content' => 'Hi John, we\'re making great progress! The frontend components are about 60% complete, and we\'re on track for the deadline. I\'ll send you a detailed update by end of week.',
            'is_read' => false,
        ]);

        Message::create([
            'sender_id' => $accountManager->id,
            'recipient_id' => $projectManager->id,
            'messageable_type' => Project::class,
            'messageable_id' => $project1->id,
            'content' => 'Mike, the client is asking about the mobile responsiveness timeline. Can we prioritize that task?',
            'is_read' => true,
        ]);

        Message::create([
            'sender_id' => $projectManager->id,
            'recipient_id' => $talent->id,
            'messageable_type' => Task::class,
            'messageable_id' => $task1->id,
            'content' => 'Great work on the components so far! Please focus on mobile responsiveness next - it\'s become a priority.',
            'is_read' => false,
        ]);

        // Update task and project spent hours
        $task1->updateSpentHours();
        $task2->updateSpentHours();
        $project1->updateSpentHours();
    }
}