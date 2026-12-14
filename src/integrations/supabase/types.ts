export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      division_heads: {
        Row: {
          created_at: string
          created_by: string | null
          display_name: string
          division: string
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          display_name: string
          division: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          display_name?: string
          division?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          division: string | null
          event_date: string
          event_time: string
          game: string
          id: string
          is_recurring: boolean | null
          recurrence_day: number | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          division?: string | null
          event_date: string
          event_time: string
          game: string
          id?: string
          is_recurring?: boolean | null
          recurrence_day?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          division?: string | null
          event_date?: string
          event_time?: string
          game?: string
          id?: string
          is_recurring?: boolean | null
          recurrence_day?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          first_name: string | null
          id: string
          last_name: string | null
          updated_at: string
          username: string | null
          vetting_status: Database["public"]["Enums"]["vetting_status"]
          vetted_at: string | null
          vetted_by: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          first_name?: string | null
          id: string
          last_name?: string | null
          updated_at?: string
          username?: string | null
          vetting_status?: Database["public"]["Enums"]["vetting_status"]
          vetted_at?: string | null
          vetted_by?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          updated_at?: string
          username?: string | null
          vetting_status?: Database["public"]["Enums"]["vetting_status"]
          vetted_at?: string | null
          vetted_by?: string | null
        }
        Relationships: []
      }
      divisions: {
        Row: {
          id: string
          slug: string
          display_name: string
          color_hex: string
          is_active: boolean
          default_roster_size: number
          created_at: string
        }
        Insert: {
          id?: string
          slug: string
          display_name: string
          color_hex: string
          is_active?: boolean
          default_roster_size: number
          created_at?: string
        }
        Update: {
          id?: string
          slug?: string
          display_name?: string
          color_hex?: string
          is_active?: boolean
          default_roster_size?: number
          created_at?: string
        }
        Relationships: []
      }
      org_settings: {
        Row: {
          id: string
          timezone: string
          check_in_open_minutes: number
          check_in_close_at_start: boolean
          late_mark_start_minutes: number
          late_mark_end_minutes: number
          mia_default_at_event_end: boolean
          created_at: string
        }
        Insert: {
          id?: string
          timezone?: string
          check_in_open_minutes?: number
          check_in_close_at_start?: boolean
          late_mark_start_minutes?: number
          late_mark_end_minutes?: number
          mia_default_at_event_end?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          timezone?: string
          check_in_open_minutes?: number
          check_in_close_at_start?: boolean
          late_mark_start_minutes?: number
          late_mark_end_minutes?: number
          mia_default_at_event_end?: boolean
          created_at?: string
        }
        Relationships: []
      }
      team_members: {
        Row: {
          created_at: string
          created_by: string
          discord: string | null
          division: string
          id: string
          instagram: string | null
          is_captain: boolean
          team_name: string
          team_number: number
          twitch: string | null
          twitter: string | null
          username: string
          youtube: string | null
        }
        Insert: {
          created_at?: string
          created_by: string
          discord?: string | null
          division: string
          id?: string
          instagram?: string | null
          is_captain?: boolean
          team_name?: string
          team_number?: number
          twitch?: string | null
          twitter?: string | null
          username: string
          youtube?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          discord?: string | null
          division?: string
          id?: string
          instagram?: string | null
          is_captain?: boolean
          team_name?: string
          team_number?: number
          twitch?: string | null
          twitter?: string | null
          username?: string
          youtube?: string | null
        }
        Relationships: []
      }
      team_settings: {
        Row: {
          created_at: string
          created_by: string | null
          division: string
          id: string
          team1_max_players: number | null
          team1_name: string | null
          team2_max_players: number | null
          team2_name: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          division: string
          id?: string
          team1_max_players?: number | null
          team1_name?: string | null
          team2_max_players?: number | null
          team2_name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          division?: string
          id?: string
          team1_max_players?: number | null
          team1_name?: string | null
          team2_max_players?: number | null
          team2_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      training_attendance: {
        Row: {
          checked_in_at: string
          id: string
          notes: string | null
          session_id: string
          user_id: string
        }
        Insert: {
          checked_in_at?: string
          id?: string
          notes?: string | null
          session_id: string
          user_id: string
        }
        Update: {
          checked_in_at?: string
          id?: string
          notes?: string | null
          session_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_attendance_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "training_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      training_sessions: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          division: string
          id: string
          is_active: boolean
          session_date: string
          session_time: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          division: string
          id?: string
          is_active?: boolean
          session_date: string
          session_time: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          division?: string
          id?: string
          is_active?: boolean
          session_date?: string
          session_time?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          division: string | null
          id: string
          role: string
          user_id: string
        }
        Insert: {
          created_at?: string
          division?: string | null
          id?: string
          role?: string
          user_id: string
        }
        Update: {
          created_at?: string
          division?: string | null
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      vetting_status: "pending" | "approved" | "rejected"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
