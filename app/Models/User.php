<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

/**
 * App\Models\User
 *
 * @property int $id
 * @property string $name
 * @property string $email
 * @property string $role
 * @property \Illuminate\Support\Carbon|null $email_verified_at
 * @property string $password
 * @property string|null $remember_token
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection|\App\Models\Project[] $clientProjects
 * @property-read \Illuminate\Database\Eloquent\Collection|\App\Models\Project[] $accountManagedProjects
 * @property-read \Illuminate\Database\Eloquent\Collection|\App\Models\Project[] $projectManagedProjects
 * @property-read \Illuminate\Database\Eloquent\Collection|\App\Models\Task[] $assignedTasks
 * @property-read \Illuminate\Database\Eloquent\Collection|\App\Models\Task[] $createdTasks
 * @property-read \Illuminate\Database\Eloquent\Collection|\App\Models\TimeLog[] $timeLogs
 * @property-read \Illuminate\Database\Eloquent\Collection|\App\Models\Ticket[] $clientTickets
 * @property-read \Illuminate\Database\Eloquent\Collection|\App\Models\Ticket[] $handledTickets
 * @property-read \Illuminate\Database\Eloquent\Collection|\App\Models\Message[] $sentMessages
 * @property-read \Illuminate\Database\Eloquent\Collection|\App\Models\Message[] $receivedMessages
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|User newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|User newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|User query()
 * @method static \Illuminate\Database\Eloquent\Builder|User whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereEmail($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereEmailVerifiedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User wherePassword($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereRememberToken($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereRole($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereUpdatedAt($value)
 * @method static \Database\Factories\UserFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * Get projects where user is the client.
     */
    public function clientProjects(): HasMany
    {
        return $this->hasMany(Project::class, 'client_id');
    }

    /**
     * Get projects managed by this account manager.
     */
    public function accountManagedProjects(): HasMany
    {
        return $this->hasMany(Project::class, 'account_manager_id');
    }

    /**
     * Get projects managed by this project manager.
     */
    public function projectManagedProjects(): HasMany
    {
        return $this->hasMany(Project::class, 'project_manager_id');
    }

    /**
     * Get tasks assigned to this talent.
     */
    public function assignedTasks(): HasMany
    {
        return $this->hasMany(Task::class, 'talent_id');
    }

    /**
     * Get tasks created by this project manager.
     */
    public function createdTasks(): HasMany
    {
        return $this->hasMany(Task::class, 'project_manager_id');
    }

    /**
     * Get time logs by this talent.
     */
    public function timeLogs(): HasMany
    {
        return $this->hasMany(TimeLog::class, 'talent_id');
    }

    /**
     * Get tickets created by this client.
     */
    public function clientTickets(): HasMany
    {
        return $this->hasMany(Ticket::class, 'client_id');
    }

    /**
     * Get tickets handled by this account manager.
     */
    public function handledTickets(): HasMany
    {
        return $this->hasMany(Ticket::class, 'account_manager_id');
    }

    /**
     * Get messages sent by this user.
     */
    public function sentMessages(): HasMany
    {
        return $this->hasMany(Message::class, 'sender_id');
    }

    /**
     * Get messages received by this user.
     */
    public function receivedMessages(): HasMany
    {
        return $this->hasMany(Message::class, 'recipient_id');
    }
}