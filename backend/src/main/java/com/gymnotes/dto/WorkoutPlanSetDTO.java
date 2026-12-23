package com.gymnotes.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;

import java.math.BigDecimal;

public record WorkoutPlanSetDTO(
        @NotNull(message = "A ordem da série é obrigatória.")
        @Positive(message = "A ordem da série deve ser maior que zero.")
        Integer setOrder,

        @NotNull(message = "O número de repetições é obrigatório.")
        @PositiveOrZero(message = "O número de repetições deve ser maior ou igual a zero.")
        Integer reps,

        @NotNull(message = "A carga em kg é obrigatória.")
        @DecimalMin(value = "0.0", message = "A carga deve ser maior ou igual a zero.")
        BigDecimal weightKg,

        @PositiveOrZero(message = "A duração deve ser maior ou igual a zero.")
        Integer durationMinutes,

        @DecimalMin(value = "0.0", message = "A distância deve ser maior ou igual a zero.")
        BigDecimal distanceKm,

        @PositiveOrZero(message = "O descanso deve ser maior ou igual a zero.")
        Integer restSeconds,

        Boolean isWarmup,

        @PositiveOrZero(message = "A duração em segundos deve ser maior ou igual a zero.")
        Integer durationSeconds
) {
    public WorkoutPlanSetDTO(Integer setOrder, Integer reps, BigDecimal weightKg) {
        this(setOrder, reps, weightKg, null, null, null, false, null);
    }
}
