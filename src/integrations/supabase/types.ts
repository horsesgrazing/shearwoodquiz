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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      answers: {
        Row: {
          answered_at: string
          id: string
          is_correct: boolean
          player_name: string
          question_id: number
          selected_option: string
        }
        ComputedFields: never
        Insert: {
          answered_at?: string
          id?: string
          is_correct?: boolean
          player_name: string
          question_id: number
          selected_option: string
        }
        Update: {
          answered_at?: string
          id?: string
          is_correct?: boolean
          player_name?: string
          question_id?: number
          selected_option?: string
        }
        Relationships: []
      }
      game_state: {
        Row: {
          current_question_index: number
          faceoff_index: number
          faceoff_players: string[]
          faceoff_revealed: boolean
          id: number
          question_revealed: boolean
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          current_question_index?: number
          faceoff_index?: number
          faceoff_players?: string[]
          faceoff_revealed?: boolean
          id?: number
          question_revealed?: boolean
          status?: string
          updated_at?: string
        }
        Update: {
          current_question_index?: number
          faceoff_index?: number
          faceoff_players?: string[]
          faceoff_revealed?: boolean
          id?: number
          question_revealed?: boolean
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      host_credentials: {
        Row: {
          id: boolean
          password_hash: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          password_hash: string
        }
        Update: {
          id?: boolean
          password_hash?: string
        }
        Relationships: []
      }
      players: {
        Row: {
          avatar: string | null
          id: string
          joined_at: string
          last_seen_at: string
          name: string
          score: number
        }
        ComputedFields: never
        Insert: {
          avatar?: string | null
          id?: string
          joined_at?: string
          last_seen_at?: string
          name: string
          score?: number
        }
        Update: {
          avatar?: string | null
          id?: string
          joined_at?: string
          last_seen_at?: string
          name?: string
          score?: number
        }
        Relationships: []
      }
      quiz_sessions: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          is_host: boolean
          player_name: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          is_host?: boolean
          player_name: string
          token_hash: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          is_host?: boolean
          player_name?: string
          token_hash?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_answer_count: { Args: { p_question_id: number }; Returns: number }
      get_faceoff_answers: {
        Args: { p_token?: string }
        Returns: {
          is_correct: boolean
          player_name: string
          question_id: number
          selected_option: string
        }[]
      }
      get_my_answers: {
        Args: { p_token: string }
        Returns: {
          answered_at: string
          id: string
          is_correct: boolean
          player_name: string
          question_id: number
          selected_option: string
        }[]
        SetofOptions: {
          from: "*"
          to: "answers"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      host_action: {
        Args: {
          p_action: string
          p_current_index?: number
          p_faceoff_index?: number
          p_finalists?: string[]
          p_token: string
        }
        Returns: undefined
      }
      host_login: { Args: { p_password: string }; Returns: string }
      join_quiz: {
        Args: { p_avatar: string; p_existing_token?: string; p_name: string }
        Returns: string
      }
      player_heartbeat: { Args: { p_token: string }; Returns: undefined }
      quiz_session_name: {
        Args: { p_is_host?: boolean; p_token: string }
        Returns: string
      }
      quiz_token_hash: { Args: { p_token: string }; Returns: string }
      submit_quiz_answer: {
        Args: {
          p_is_correct: boolean
          p_points: number
          p_question_id: number
          p_selected_option: string
          p_token: string
        }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
