<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RolePermissionSeeder extends Seeder
{
    /**
     * Create the RBAC roles and permissions used across the app.
     */
    public function run(): void
    {
        // Make sure the cached permissions are flushed before seeding.
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        $permissions = [
            'manage-aksi',
            'manage-artikel',
            'manage-users',
            'manage-settings',
            'view-calculator',
        ];

        foreach ($permissions as $permission) {
            Permission::findOrCreate($permission, 'web');
        }

        // Refresh the cache so the freshly created permissions can be resolved
        // by name when syncing them onto the roles below.
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        // Admin can do everything.
        $admin = Role::findOrCreate('admin', 'web');
        $admin->syncPermissions($permissions);

        // Regular users may only use the carbon calculator.
        $user = Role::findOrCreate('user', 'web');
        $user->syncPermissions(['view-calculator']);
    }
}
