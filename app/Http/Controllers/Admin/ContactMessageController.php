<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ContactMessageController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->string('status')->toString();

        $messages = ContactMessage::query()
            ->when(
                in_array($status, [
                    ContactMessage::STATUS_UNREAD,
                    ContactMessage::STATUS_READ,
                    ContactMessage::STATUS_ARCHIVED,
                ], true),
                fn ($query) => $query->where('status', $status)
            )
            ->latest()
            ->get();

        return Inertia::render('admin/messages', [
            'messages' => $messages,
            'activeFilter' => $status ?: 'all',
            'counts' => [
                'all' => ContactMessage::count(),
                'unread' => ContactMessage::where('status', ContactMessage::STATUS_UNREAD)->count(),
                'read' => ContactMessage::where('status', ContactMessage::STATUS_READ)->count(),
                'archived' => ContactMessage::where('status', ContactMessage::STATUS_ARCHIVED)->count(),
            ],
        ]);
    }

    public function update(Request $request, ContactMessage $contactMessage): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', Rule::in([
                ContactMessage::STATUS_UNREAD,
                ContactMessage::STATUS_READ,
                ContactMessage::STATUS_ARCHIVED,
            ])],
        ]);

        $contactMessage->update([
            'status' => $validated['status'],
            'read_at' => $validated['status'] === ContactMessage::STATUS_UNREAD
                ? null
                : ($contactMessage->read_at ?? now()),
        ]);

        return back()->with('success', 'Message status updated.');
    }

    public function destroy(ContactMessage $contactMessage): RedirectResponse
    {
        $contactMessage->delete();

        return back()->with('success', 'Message deleted.');
    }
}
