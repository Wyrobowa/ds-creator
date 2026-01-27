# Header vs NavBar

In this design system, we provide two components for the top area of your application: `Header` and `NavBar`. While they might look similar, they serve different purposes.

## Header

The `Header` component is primarily focused on **identity** and **session state**.

- **Purpose**: Displays the brand logo, application title, and user-related actions (Login, Logout, User profile).
- **When to use**: Use it as the persistent top bar across the entire site where branding and user status are the priority.
- **Key Features**:
  - Logo and Title support.
  - Built-in User profile/welcome message.
  - Standard Login/Logout/Signup buttons.

## NavBar

The `NavBar` component is focused on **navigation** and **information architecture**.

- **Purpose**: Provides links to different sections or pages of the application.
- **When to use**: Use it when you need to provide clear navigational paths for the user. It can be used alone or placed inside or below a `Header`.
- **Key Features**:
  - List of navigational items (links/buttons).
  - Active state tracking (highlighting current page).
  - Support for custom actions on the right side.
  - Optional logo support for simpler apps.

## Comparison Table

| Feature          | Header                                | NavBar                                                  |
| :--------------- | :------------------------------------ | :------------------------------------------------------ |
| **Primary Goal** | Branding & User State                 | Navigation                                              |
| **Layout**       | Logo + Title (Left) / Actions (Right) | Logo (Optional) + Links (Center/Left) / Actions (Right) |
| **Items**        | Fixed set (Login/Logout)              | Dynamic list of items                                   |
| **Context**      | Global App Identity                   | Contextual or Global Navigation                         |

## Best Practices

1. **Combined Usage**: For complex applications, you can use the `Header` for global branding and the `NavBar` immediately below it for section-specific navigation. See our `AppLayout` for a live example of this pattern.
2. **Simplified Usage**: For smaller apps or internal tools, a single `NavBar` with a logo might be sufficient to handle both branding and navigation.
3. **Consistency**: Ensure that if you use a `NavBar`, the `activeId` correctly reflects the user's current location in the app.
